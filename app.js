const heading = React.createElement("h1",{id:"heading", xyz:"abc"},"Hello World from React!!");        
const root = ReactDOM.createRoot(document.getElementById("root"));
   
console.log(heading);// return an js object 
root.render(heading);

/*<div id="parent">
    <div id="child">
        <h1></h1>
    </div>
</div>*/ 

const parent = React.createElement(
    "div",{id:"parent"},
    React.createElement("div",{id:"child"},
        React.createElement("h1",{},"madam"))); 



root.render(parent);


/*<div id="parent">
    <div id="child">
        <h1></h1>
        <h2></h2>
    </div>
</div>*/ 
const parent1 = React.createElement(
    "div",{id:"parent"},
    React.createElement("div",{id:"child"},
        [React.createElement("h1",{},"hello"),React.createElement("h2",{},"venugopal")])); 

root.render(parent1);   

/*<div id="parent">
    <div id="child">
        <h1></h1>
        <h2></h2>
    </div>
    <div id="child2">
        <h1></h1>
        <h2></h2>
    </div>
</div>*/  

const parent2 = React.createElement(
    "div",
    {id:"parent"},
   [React.createElement(
        "div",
        {id:"child"},
        [React.createElement("h1",{},"i am the first h1 tag"), React.createElement("h2",{},"i am the first h2 tag")]

    ), 
    React.createElement(
        "div",
        {id:"child2"},
        [React.createElement(
            "h1",
            {},
            "i am the second h1 tag"
        ), React.createElement("h2",{},"i am the second h2 tag")]

    )]
)


root.render(parent2);

