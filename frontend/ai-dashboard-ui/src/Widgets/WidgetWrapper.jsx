import { Paper, Typography, Box, IconButton, Tooltip } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import KPIWidget from './KPIWidget';
import BarChartWidget from './BarChartWidget';
import PieChartWidget from './PieChartWidget';
import TableWidget from './TableWidget';
import TextWidget from './TextWidget';
import InsightWidget from './InsightWidget';

const widgetMap = {
  kpi: KPIWidget,
  bar: BarChartWidget,
  pie: PieChartWidget,
  table: TableWidget,
  text: TextWidget,
  insight: InsightWidget,
};

const WidgetWrapper = ({ widget, onRemove, onLockToggle, isLocked }) => {
  const WidgetComponent = widgetMap[widget.type];

  // Render HTML widget if present
  if (widget.html) {
    return (
      <Paper elevation={1} sx={{ height: '100%', p: 1, overflow: 'auto', position: 'relative' }}>
        <Box sx={{ position: 'absolute', top: 2, right: 2, zIndex: 1, display: 'flex' }}>
          <Tooltip title={isLocked ? 'Unlock' : 'Lock'}>
            <IconButton size="small" onClick={onLockToggle}>
              {isLocked ? <LockIcon fontSize="small" /> : <LockOpenIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Remove">
            <IconButton size="small" onClick={onRemove}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
        <Typography
          variant="subtitle2"
          gutterBottom
          color="textSecondary"
          className="drag-handle"
          sx={{ cursor: 'grab', userSelect: 'none', pr: 6 }}
        >
          {widget.title}
        </Typography>
        <div style={{ height: 'calc(100% - 30px)' }} dangerouslySetInnerHTML={{ __html: widget.html }} />
      </Paper>
    );
  }

  // Typed widget
  const ContentComponent = widgetMap[widget.type];
  if (!ContentComponent) {
    return (
      <Paper sx={{ p: 2, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography color="textSecondary">Unknown widget: {widget.type}</Typography>
      </Paper>
    );
  }

  return (
    <Paper elevation={1} sx={{ height: '100%', p: 1, overflow: 'auto', position: 'relative', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ position: 'absolute', top: 2, right: 2, zIndex: 1, display: 'flex' }}>
        <Tooltip title={isLocked ? 'Unlock' : 'Lock'}>
          <IconButton size="small" onClick={onLockToggle}>
            {isLocked ? <LockIcon fontSize="small" /> : <LockOpenIcon fontSize="small" />}
          </IconButton>
        </Tooltip>
        <Tooltip title="Remove">
          <IconButton size="small" onClick={onRemove}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
      <Typography
        variant="subtitle2"
        gutterBottom
        color="textSecondary"
        className="drag-handle"
        sx={{ cursor: 'grab', userSelect: 'none', pr: 6 }}
      >
        {widget.title}
      </Typography>
      <div style={{ flex: 1, minHeight: 0 }}>
        <ContentComponent data={widget.data} config={widget.config} />
      </div>
    </Paper>
  );
};

export default WidgetWrapper;