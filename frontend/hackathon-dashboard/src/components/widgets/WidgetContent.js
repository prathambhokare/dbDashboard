import React from 'react';

const ChartContent = ({ data = {}, color }) => {
  const values = data.values && data.values.length ? data.values : [40, 65, 50, 80, 60, 90];
  const max = Math.max(...values, 1);
  return (
    <div className="widget-pad chart-widget">
      <div className="chart-bars">
        {values.map((v, i) => (
          <div key={i} className="chart-bar" style={{ height: `${(v / max) * 100}%`, background: color.accent }} />
        ))}
      </div>
    </div>
  );
};

const StatsContent = ({ data = {}, color }) => {
  const metrics = data.metrics && data.metrics.length
    ? data.metrics
    : [{ label: 'Total Users', value: '1,234' }, { label: 'Revenue', value: '$56K' }];
  return (
    <div className="widget-pad stats-widget">
      {metrics.map((m, i) => (
        <div className="stat-block" key={i}>
          <div className="stat-value" style={{ color: color.accent }}>{m.value}</div>
          <div className="stat-label">{m.label}</div>
        </div>
      ))}
    </div>
  );
};

const TableContent = ({ data = {}, color }) => {
  const columns = data.columns && data.columns.length ? data.columns : ['Order', 'Status'];
  const rows = data.rows && data.rows.length ? data.rows : [['#001', '✅ Delivered'], ['#002', '🚚 Shipping']];
  return (
    <div className="widget-pad table-widget">
      <table>
        <thead>
          <tr style={{ borderBottom: `2px solid ${color.accent}` }}>
            {columns.map((c, i) => <th key={i}>{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri}>{row.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const CalendarContent = ({ data = {} }) => (
  <div className="widget-pad calendar-widget">
    <div className="calendar-icon">📅</div>
    <div className="calendar-label">{data.label || 'This Month'}</div>
  </div>
);

const ListContent = ({ data = {}, color }) => {
  const items = data.items && data.items.length ? data.items : ['First item', 'Second item', 'Third item'];
  return (
    <div className="widget-pad list-widget">
      {items.map((item, i) => (
        <div className="list-row" key={i}>
          <span className="list-dot" style={{ background: color.accent }} />
          {item}
        </div>
      ))}
    </div>
  );
};

const ProgressContent = ({ data = {}, color }) => {
  const percent = Math.min(100, Math.max(0, data.percent ?? 60));
  return (
    <div className="widget-pad progress-widget">
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%`, background: color.accent }} />
      </div>
      <div className="progress-label">{data.label || 'Progress'} — {percent}%</div>
    </div>
  );
};

const KpiContent = ({ data = {}, color }) => (
  <div className="widget-pad kpi-widget">
    <div className="kpi-value" style={{ color: color.accent }}>{data.value ?? '42'}</div>
    <div className="kpi-label">{data.label || 'Total'}</div>
  </div>
);

const TextContent = ({ data = {} }) => (
  <div className="widget-pad text-widget">
    <p>{data.content || 'Add a short note here.'}</p>
  </div>
);

const GenericContent = ({ data = {} }) => (
  <div className="widget-pad generic-widget">
    {Object.keys(data).length
      ? Object.entries(data).map(([k, v]) => (
        <div key={k} className="generic-row">
          <span className="generic-key">{k}</span>
          <span className="generic-value">{typeof v === 'object' ? JSON.stringify(v) : String(v)}</span>
        </div>
      ))
      : <p>No content yet.</p>}
  </div>
);

// Registry: adding a new widget type only means adding a component + entry here.
const WIDGET_RENDERERS = {
  chart: ChartContent,
  stats: StatsContent,
  table: TableContent,
  calendar: CalendarContent,
  list: ListContent,
  progress: ProgressContent,
  kpi: KpiContent,
  text: TextContent,
};

const WidgetContent = ({ type, data = {}, color }) => {
  const Renderer = WIDGET_RENDERERS[type] || GenericContent;
  return <Renderer data={data} color={color} />;
};

export default WidgetContent;