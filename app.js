// app.js
const fs = require("fs").promises
const prompt = require("prompt-sync")({ sigint: true })

let currentUser = null // stores the logged-in user object

/**
 * Load JSON data from a file asynchronously
 * @param {string} filename - Path to JSON file
 * @returns {Promise<Object[]>} - Parsed JSON array or empty array if file read fails
 */
async function loadJSON(filename) {
    try {
        const data = await fs.readFile(filename, "utf8")
        return JSON.parse(data)
    } catch (err) {
        console.error(`Error reading ${filename}:`, err)
        return []
    }
}

/**
 * Save JSON data to a file asynchronously
 * @param {string} filename - Path to JSON file
 * @param {Object[]} data - Array of objects to save
 * @returns {Promise<void>}
 */
async function saveJSON(filename, data) {
    try {
        await fs.writeFile(filename, JSON.stringify(data, null, 2))
    } catch (err) {
        console.error(`Error writing to ${filename}:`, err)
    }
}

/**
 * Prompt user to log in
 * @param {Object[]} users - Array of user objects with username/password
 * @returns {Object|null} - Logged-in user object or null if login fails
 */
function login(users) {
    const username = prompt("Enter username: ")
    const password = prompt("Enter password: ")

    const user = users.find(
        (u) => u.username === username && u.password === password
    )

    if (!user) {
        console.log("Invalid login. Exiting...")
        return null
    }

    console.log(`Welcome, ${user.username}!`)
    return user
}

/**
 * Find a photo by ID
 * @param {Object[]} photos - Array of photo objects
 * @param {number} id - Photo ID
 * @returns {Object|null} - Photo object or null if not found
 */
function findPhoto(photos, id) {
    return photos.find((p) => p.id === id) || null
}

/**
 * Convert album IDs to album names for display
 * @param {number[]} albumIds - Array of album IDs
 * @param {Object[]} albums - Array of album objects
 * @returns {string[]} - Array of album names
 */
function getAlbumNames(albumIds, albums) {
    let names = []
    for (let i = 0; i < albumIds.length; i++) {
        for (let j = 0; j < albums.length; j++) {
            if (albums[j].id === albumIds[i]) {
                names.push(albums[j].name)
                break
            }
        }
    }
    return names
}

/**
 * Display full details of a photo
 * @param {Object} photo - Photo object
 * @param {Object[]} albums - Array of album objects
 */
function displayPhoto(photo, albums) {
    console.log("ID:", photo.id)
    console.log("Owner:", photo.owner)
    console.log("Filename:", photo.filename)
    console.log("Title:", photo.title)
    console.log("Date:", photo.date)
    console.log("Description:", photo.description)
    console.log("Resolution:", photo.resolution)
    console.log("Albums:", getAlbumNames(photo.albums, albums).join(", "))
    console.log("Tags:", photo.tags.join(", "))
}

/**
 * Update the description of a photo if owned by current user
 * @param {Object[]} photos - Array of photo objects
 * @param {number} id - Photo ID
 */
function updatePhotoDescription(photos, id) {
    const photo = findPhoto(photos, id)
    if (!photo) {
        console.log("Photo not found.")
        return
    }
    if (photo.owner !== currentUser.id) {
        console.log("Error: You do not own this photo.")
        return
    }
    const newDesc = prompt("Enter new description: ")
    if (newDesc.trim() !== "") {
        photo.description = newDesc
        console.log("Description updated successfully.")
    } else {
        console.log("No changes made.")
    }
}

/**
 * Add a tag to a photo if owned by current user
 * @param {Object[]} photos - Array of photo objects
 * @param {number} id - Photo ID
 */
function tagPhoto(photos, id) {
    const photo = findPhoto(photos, id)
    if (!photo) {
        console.log("Photo not found.")
        return
    }
    if (photo.owner !== currentUser.id) {
        console.log("Error: You do not own this photo.")
        return
    }
    const tag = prompt("Enter a tag to add: ").trim()
    if (tag === "") {
        console.log("No tag entered.")
        return
    }
    if (!photo.tags.includes(tag)) {
        photo.tags.push(tag)
        console.log("Tag added successfully.")
    } else {
        console.log("Tag already exists.")
    }
}

/**
 * Main menu loop
 * @param {Object[]} photos - Array of photo objects
 * @param {Object[]} albums - Array of album objects
 */
async function mainMenu(photos, albums) {
    while (true) {
        console.log("\nMenu:")
        console.log("1. View a photo")
        console.log("2. Update photo description")
        console.log("3. Add a tag to a photo")
        console.log("4. Exit")

        const choice = prompt("Enter choice: ")

        switch (choice) {
            case "1":
                const id1 = parseInt(prompt("Enter photo ID: "))
                const photo1 = findPhoto(photos, id1)
                if (photo1) displayPhoto(photo1, albums)
                else console.log("Photo not found.")
                break

            case "2":
                const id2 = parseInt(prompt("Enter photo ID: "))
                updatePhotoDescription(photos, id2)
                await saveJSON("photos.json", photos)
                break

            case "3":
                const id3 = parseInt(prompt("Enter photo ID: "))
                tagPhoto(photos, id3)
                await saveJSON("photos.json", photos)
                break

            case "4":
                console.log("Goodbye!")
                return

            default:
                console.log("Invalid choice. Try again.")
        }
    }
}

/**
 * Program entry point
 */
async function main() {
    const users = await loadJSON("users.json")
    const photos = await loadJSON("photos.json")
    const albums = await loadJSON("albums.json")

    currentUser = login(users)
    if (!currentUser) return

    await mainMenu(photos, albums)
}

// Run the program
main()



