import BarChartWidget from "../widgets/BarChartWidget";
import TableWidget from "../widgets/TableWidget";


function WidgetRenderer({widget}){


 switch(widget.type){


 case "bar_chart":

 return (

 <BarChartWidget 
    data={widget.data}
 />


 );


 case "table":

 return (

 <TableWidget 
    data={widget.data}
 />

 );


 default:

 return <h3>Unknown Widget</h3>


 }


}


export default WidgetRenderer;