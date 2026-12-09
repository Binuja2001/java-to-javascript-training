// 1. Create a type TrafficLight that allows only "red", "yellow", "green".
// 2. Create a function getAction(light: TrafficLight) that returns:
//      "red" → "Stop", "yellow" → "Get ready", "green" → "Go"
// 3. Call it with all three values and print the results.
// 4. Try calling it with "blue" and see what error you get.


type TrafficLight = "red"|"yellow"|"green";
function getAction(light: TrafficLight){
    if(light==="red"){
        return "Stop";
    }else if (light==="yellow"){
        return "Get ready";
    }else if(light==="green"){
        return "Go"
    }
}
console.log(getAction("red"));
console.log(getAction("yellow"));
console.log(getAction("green"));
// getAction("blue");