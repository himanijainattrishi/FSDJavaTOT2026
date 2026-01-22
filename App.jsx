console.log("hello")

const parent=document.getElementById('container')
const root=ReactDOM.createRoot(parent)
// const h2=React.createElement("h2",{},"welcome to react div")
// const l1=React.createElement("li",{},"java programming")
// const l2=React.createElement("li",{},"python")
// const l3=React.createElement("li",{},"Data-Structure")
// const l4=React.createElement("li",{},"React")
// const img=React.createElement("img",{src:"dog.jpg",style:{height:"100px",width:"100px"}})
// const ul=React.createElement("ul",{style:{color:'red'}},l1,l2,l3,l4)
// const div=React.createElement('div',{},h2,img,ul)


const h2=<h2>hello word</h2>
//const h2=React.createElement("h2",{style:{color:'red',fontSize:'20px'}},"welcome to react div")
root.render(h2)