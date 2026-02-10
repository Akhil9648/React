var playHandler=function(){

};
var pauseHandler=function(){
    console.log("Music paused");
};
var stopHandler=function(){
    console.log("Music Stopped");
};
// Assign handlers to events
eventEmitter.on("play",playHandler)
eventEmitter.on("pause",pauseHandler)
eventEmitter.on("stop",stopHandler)
// Fire Events
eventEmitter.exit('play');
eventEmitter.exit('pause');
eventEmitter.exit('stop');