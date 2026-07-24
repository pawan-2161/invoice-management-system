export default function RecentCustomers(){

const customers=[

"Rahul",

"Amit",

"Rakesh",

];

return(

<div className="bg-white rounded-xl shadow-md p-5">

<h2 className="font-bold mb-4">

Recent Customers

</h2>

{

customers.map((customer,index)=>(

<div

key={index}

className="border-b py-3"

>

{customer}

</div>

))

}

</div>

)

}