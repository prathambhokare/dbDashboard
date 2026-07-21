import {

 BarChart,
 Bar,
 XAxis,
 YAxis,
 Tooltip,
 CartesianGrid

} from "recharts";


function BarChartWidget({data}){


return (

<BarChart

 width={500}

 height={250}

 data={data.dataset}

>


<CartesianGrid strokeDasharray="3 3"/>


<XAxis 
 dataKey={data.xAxis}
/>


<YAxis/>


<Tooltip/>


<Bar

 dataKey={data.yAxis}

/>


</BarChart>


)

}


export default BarChartWidget;