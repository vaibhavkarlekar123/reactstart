
// const root=document.getElementById('root');

// const head=document.createElement('h1');
// head.innerHTML="vaibhav karl";
// head.style.backgroundColor="aqua";
// root.append(head);

// const head2=document.createElement('h2');
// head2.innerHTML="kar";
// head2.style.backgroundColor="aqua";
// root.append(head2);

// const react={
//     createElement: function(tag,styles,content){
//         const element= document.createElement(tag);
//         for(let key in styles){
//             element.style.key=styles[key];
//         }
 
//         element.innerText=content;
//         return element;
//     }
// }

// const header=react.createElement('h1',{fontsize:'50px',backgroundcolor:'Black',color:"black"},"heyy react");
// const header2=react.createElement('h1',{fontsize:'50px',backgroundcolor:'Aqua',color:"black"},"yoo bro i welcome");
// root.append(header);
// root.append(header2)

const header=React.createElement('h1',{id:"ele1",style:{fontSize:'50px',backgroundColor:'pink',color:"black"}},"first react program");
const header1=React.createElement('h1',{id:"ele2",style:{fontSize:'50px',backgroundColor:'pink',color:"black"}},"second react program");
const divele=React.createElement('div',{id:"div1",style:{backgroundColor:'Black'}},[header,header1]);

const root=ReactDOM.createRoot(document.getElementById('root'));
    // root.render(header);
    // root.render(header1);
    root.render(divele);