function TableWidget({data}){


return (

<table border="1">

<thead>

<tr>

<th>
Customer
</th>

<th>
Revenue
</th>

</tr>

</thead>


<tbody>


{
data.map(row=>(

<tr key={row.customer}>

<td>
{row.customer}
</td>


<td>
₹{row.revenue}
</td>


</tr>


))
}


</tbody>


</table>

)


}


export default TableWidget;