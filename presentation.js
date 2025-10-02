// presentation.js
const prompt = require('prompt-sync')();
const business = require('./business');

/**
 * Starts the interactive application flow.
 * Handles user login, menu options, and input.
 * @returns {Promise<void>}
 */
async function startApp() {
    console.log("=== Photo Management System ===");

    // Login first
    let username = prompt("Enter username: ");
    let password = prompt("Enter password: ");

    let user = await business.authenticateUser(username, password);
    if (!user) {
        console.log("Invalid login. Exiting...");
        return;
    }

    console.log(`Welcome, ${user.username}!`);

    let exit = false;
    while (!exit) {
        console.log("\nMenu:");
        console.log("1. Find Photo by ID");
        console.log("2. Add Album");
        console.log("3. List Albums");
        console.log("4. Tag Photo");
        console.log("5. Exit");

        let choice = prompt("Choose option: ");
        switch (choice) {
            case "1":
                let photoId = prompt("Enter Photo ID: ");
                await business.findPhoto(user.username, photoId);
                break;
            case "2":
                let albumName = prompt("Enter Album Name: ");
                await business.addAlbum(user.username, albumName);
                break;
            case "3":
                await business.listAlbums(user.username);
                break;
            case "4":
                let tagId = prompt("Enter Photo ID: ");
                let tag = prompt("Enter Tag: ");
                await business.tagPhoto(user.username, tagId, tag);
                break;
            case "5":
                exit = true;
                break;
            default:
                console.log("Invalid choice.");
        }
    }
}

module.exports = { startApp };
