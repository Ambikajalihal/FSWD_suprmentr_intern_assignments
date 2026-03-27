import React, { useState } from "react";

function Mood(){

const [mood,setMood]=useState("");

return(
<div className="card">

<h2>😊 Mood Tracker</h2>

<button onClick={()=>setMood("Happy")}>😊 Happy</button>
<button onClick={()=>setMood("Sad")}>😢 Sad</button>
<button onClick={()=>setMood("Angry")}>😡 Angry</button>

<h3>Your Mood: {mood}</h3>

</div>
);
}

export default Mood;