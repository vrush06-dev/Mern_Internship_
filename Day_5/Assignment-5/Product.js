const Product_Details = [
    {
        pid:1,
        p_name:"Bag",
        price:500,
        No_of_products:100
    },
    {
        pid:2,
        p_name:"Pencil",
        price:10,
        No_of_products:500
    },
    {
        pid:3,
        p_name:"NoteBooks",
        price:50,
        No_of_products:1000
    },
    {
        pid:4,
        p_name:"Books",
        price:100,
        No_of_products:400
    }
];

// console.log(Product_Details);

xconsole.log("Displaying only name,price of Products : ");
const product = Product_Details.map((p)=>({
    name : p.p_name,
    price : p.price,
}));
// console.log(product);

console.log(" Display all Products having count greater than 100 using the filter()");
const prod = Product_Details.filter((p)=>p.price > 100).forEach((p)=>console.log(p));

console.log();

console.log("Sort products by their prices in descending order using the sort() method.");
const sorting = Product_Details.sort((a,b)=>a.price - b.price ).forEach((p)=>console.log(p));


