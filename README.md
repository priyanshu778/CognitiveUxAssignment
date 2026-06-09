

# CognitiveUx Frontend Internship Assignment

## Overview

This project is a complete implementation of the assigned frontend tasks using only:

* HTML5
* CSS3
* Vanilla JavaScript

No external frameworks, UI libraries, or third-party frontend dependencies were used, as per the assignment requirements.

The solution has been developed as a single responsive website containing all three tasks.

---

# Project Structure

```
project-root/
│
├── index.html
│
├── css/
│   ├── task1.css
│   ├── task2.css
│   └── task3.css
│
├── js/
│   ├── task.js
│   └── task1.js
│
├── assets/
│   ├── logo.svg
│   ├── bms.webp
│   ├── ixigo.webp
│   ├── reliance-digital.webp
│  
│
└── README.md
```

---

# Task 1: Exclusive Privileges Section

## Objective

Create a pixel-perfect recreation of the "Exclusive Privileges" section from the provided ICICI Bank webpage.

## Implementation

### Features

* Responsive card carousel
* Previous / Next navigation
* Dot navigation indicators
* Auto-slide functionality
* Smooth transitions and animations
* Mobile responsive layout
* Visual styling closely matching the original design

### Approach

The section was built using:

* Flexbox
* CSS transforms
* CSS transitions
* Vanilla JavaScript carousel logic

Cards are positioned using absolute positioning and transformed into:

* Active card
* Previous card
* Next card

This creates the layered 3D carousel effect visible in the original design.

### Assets

The assignment assets were recreated using the available downloaded brand images:

* Ixigo
* BookMyShow
* Reliance Digital
* Apple

---

# Task 2: YouTube Video Chapters

## Objective

Create:

1. A video carousel containing multiple YouTube videos.
2. Chapter navigation for the currently selected video.
3. An automated chapter generation system.

---

## Part A: Video Carousel

### Features

* Multiple YouTube videos
* Previous / Next navigation
* Dynamic video switching
* Embedded using YouTube Iframe API

Videos used:

* RJTCAL1DRro
* xmmxkmVSiq0
* jj_aUFX8SV8

---

## Part B: Video Chapters

### Features

* Chapter list displayed below video
* Clickable chapter navigation
* Direct seek functionality

Example:

```
0:00 - Introduction
1:00 - Overview
2:00 - Features
4:00 - Conclusion
```

When a chapter is clicked:

```javascript
player.seekTo(chapterTime)
```

The video immediately jumps to that section.

---

## Part C: Automatic Chapter Generator

### Features

* Accepts a YouTube URL
* Generates chapter markers automatically
* Creates evenly distributed timestamps
* Displays generated chapter structure

### Logic Used

The current implementation:

1. Accepts a YouTube URL.
2. Retrieves video duration.
3. Divides the video into logical intervals.
4. Generates chapter markers automatically.

Example:

```
00:00 - Introduction
02:00 - Overview
04:00 - Main Discussion
06:00 - Key Takeaways
08:00 - Conclusion
```

### Note

Due to browser-side limitations and the assignment restriction of using only Vanilla JavaScript, automatic semantic chapter generation based on video content is not possible without:

* Speech-to-text processing
* AI summarization
* Backend processing

The current implementation demonstrates the workflow and architecture required for a scalable chapter generation system.

---

# Task 3: Lead Generation Form on Video

## Objective

Display a lead capture form after a user watches an embedded YouTube video for 6 seconds.

---

## Features

* Embedded YouTube video
* Playback tracking
* Form popup after 6 seconds
* Video pauses automatically
* User can close form
* User can submit form
* Video resumes after interaction

---

## User Flow

1. User starts video.

2. System detects playback.

3. 6-second timer begins.

4. Video pauses automatically.

5. Lead form appears.

6. User:

   * Closes form OR
   * Submits form

7. Video resumes playback.

---

## Lead Form Fields

* Full Name
* Email Address
* Phone Number

---

## Technical Approach

Implemented using:

* YouTube Iframe API
* Player state monitoring
* JavaScript timers
* Overlay modal component

Event detection:

```javascript
YT.PlayerState.PLAYING
```

Timer:

```javascript
setTimeout(() => {
    showLeadForm();
}, 6000);
```

---

# Responsive Design

The website is fully responsive and supports:

* Desktop
* Tablet
* Mobile

Techniques used:

* Flexible layouts
* Relative sizing
* Media queries
* Responsive video containers

---

# Performance Considerations

* No external UI libraries
* Lightweight Vanilla JavaScript
* Optimized DOM manipulation
* Minimal dependencies
* Fast initial load

---

# Assumptions

For Task 2:

A fully automatic AI-powered chapter generation system would normally require:

* Video transcript extraction
* Speech recognition
* NLP processing
* Backend services

Since the assignment requires HTML, CSS and Vanilla JavaScript only, a frontend-only implementation was created to demonstrate the intended workflow.

---

# Browser Compatibility

Tested on:

* Google Chrome
* Microsoft Edge
* Brave Browser

Modern browsers supporting:

* ES6 JavaScript
* Flexbox
* CSS Transforms
* YouTube Iframe API

---

# Developed By

Priyanshu Kumar

Email: [priyanshuk7788@gmail.com](mailto:priyanshuk7788@gmail.com)

Mobile: +91 9546944968

---

Thank you for reviewing this submission.
