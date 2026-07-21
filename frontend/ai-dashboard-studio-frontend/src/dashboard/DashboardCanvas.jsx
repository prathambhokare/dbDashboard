import GridLayout from "react-grid-layout";

import WidgetRenderer from "./WidgetRenderer";

import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";


function DashboardCanvas({dashboard}){


 const layout =
 dashboard.widgets.map((widget,index)=>(

 {

   i:widget.id,

   x:widget.position?.x || index*4,

   y:widget.position?.y || 0,

   w:widget.size.width,

   h:widget.size.height

 }

 ));


 return (

 <>

 <div>

 <h3>
 {dashboard.summary.content}
 </h3>


 <GridLayout

   className="layout"

   layout={layout}

   cols={12}

   rowHeight={40}

   width={1200}

   draggableHandle=".drag"

   >

 {

 dashboard.widgets.map(widget=>(


 <div key={widget.id}>


   <div className="drag">

       {widget.title}

   </div>


   <WidgetRenderer 
       widget={widget}
   />


 </div>


 ))

 }


 </GridLayout>


 </div>


 </>


 )

}


export default DashboardCanvas;