export const streamDashboardFromPrompt = (promptText, onEvent, onError, onClose) => {
  const payload = {
    dashboardId: `dash_${Date.now()}`,
    version: 1,
    title: promptText || 'Dynamic Dashboard',
    layout: { type: 'grid', rowHeight: 30 },
    widgets: [
      {
        id: `w_${Date.now()}_1`,
        type: 'stat_card',
        title: 'Total Sales',
        subtitle: 'Last month',
        position: { col: 0, row: 0, w: 4, h: 2 },
        dataRequest: { source: 'json:sales.json', limit: 5 }
      },
      {
        id: `w_${Date.now()}_2`,
        type: 'bar_chart',
        title: 'Sales by Product',
        subtitle: null,
        position: { col: 4, row: 0, w: 8, h: 4 },
        dataRequest: { source: 'json:sales.json', limit: 10 }
      }
    ]
  };

  fetch('http://localhost:8080/api/dashboards/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(async (response) => {
    if (!response.ok) throw new Error('Failed to connect to dashboard stream');
    
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) {
        if (onClose) onClose();
        break;
      }

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n\n');
      buffer = lines.pop();

      for (const line of lines) {
        const messageLine = line.split('\n').find(l => l.startsWith('data:'));
        if (messageLine) {
          try {
            const jsonStr = messageLine.replace('data:', '').trim();
            const eventData = JSON.parse(jsonStr);
            // eventData contains { event: 'dashboard_skeleton' | 'widget_update' | 'dashboard_done', ... }
            if (onEvent) onEvent(eventData);
          } catch (e) {
            console.error('Failed to parse SSE message JSON:', e);
          }
        }
      }
    }
  }).catch((err) => {
    if (onError) onError(err);
  });
};