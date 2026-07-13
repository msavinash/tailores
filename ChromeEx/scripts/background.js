const BASE_URL = "https://tailores-backend-638359847690.us-central1.run.app"

chrome.runtime.onInstalled.addListener(function(details){
    if(details.reason == "install"){
        // console.log("This is a first install!");
        chrome.tabs.create({url: BASE_URL + "/welcome"});
    }else if(details.reason == "update"){
        var thisVersion = chrome.runtime.getManifest().version;
        // console.log("Updated from " + details.previousVersion + " to " + thisVersion + "!");
        chrome.tabs.create({url: BASE_URL + "/welcome"});
    }
});