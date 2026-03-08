// Step 1: Find the elements
const launchBtn = document.getElementById("launch-btn");
const missionStatus = document.getElementById("mission-status");
const explorername = document.getElementById("explorer-name");

// Step 2: Launch button click
launchBtn.addEventListener("click", function() {
    launchMission();
});

// Step 3: Launch function
function launchMission() {
    launchBtn.textContent = "🛸 Mission Active!";
    launchBtn.disabled = true;    // prevent clicking twice!
    missionStatus.style.color = "#7effd4";

    // Add text to the empty paragraph
    missionStatus.textContent = "📡 Signal received. Destination: Saturn orbit.";

    // Add a class (cleaner than inline styles!)
    missionStatus.classList.add("status-active");

    // Change the style of that paragraph
    missionStatus.style.color = "#7effd4";
    missionStatus.style.marginTop = "20px";
    missionStatus.style.fontSize = "15px";
}

// Double-click name to rename
explorername.addEventListener("dblclick", function() {
    const newName = prompt("Enter your explorer name:");
    if (newName) {   //only update if they typed something
        explorername.textContent = newName;
    }
});
