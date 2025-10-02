# INFS3201 – Digital Media Catalog (Assignment 2)

## Overview
This project is a **Digital Media Catalog** application implemented in **Node.js**.  
It allows users to:

- Store and organize information about photos.
- Browse photos by ID, album, or tags.
- Update photo descriptions.
- Add tags to photos.
- Log in and manage access to their own photos.

This version (Assignment 2) refactors the system to use **3-tier architecture** and introduces **user access control**.

---

## Features

1. **Login System**
   - Supports multiple users.
   - Ensures users can only view or edit their own photos.

2. **Photo Management**
   - View photo details (ID, owner, filename, title, description, resolution, albums, tags).
   - Update photo description.
   - Add tags (no duplicates).

3. **Architecture**
   - **Presentation Layer:** Handles user interaction (console input/output).  
   - **Business Logic Layer:** Processes business rules, enforces access control.  
   - **Persistence Layer:** Manages reading/writing JSON files.

---

## Files

- `app.js` – Main application, handles presentation and menu.
- `business.js` – Business logic layer functions.
- `persistence.js` – Data storage and retrieval functions.
- `photos.json` – Sample photo data (with owners, tags, albums).  
- `albums.json` – Album information.  
- `users.json` – User login information (plaintext passwords).  

---

## Usage

1. Install dependencies:  
```bash
npm install
