---
title: "RescueLink"
category: "Java Application · OOP"
order: 3
featured: true
date: "Oct – Nov 2026"
description: "A Java console application for disaster response that brings incidents, volunteers, rescue missions and relief inventory into one organised system."
tags: ["Java", "OOP", "Collections", "Exception Handling", "IntelliJ IDEA"]
repoUrl: "https://github.com/sourav-codes99/RescueLink"
glance:
  - label: "Course"
    value: "CSE 3111 · Object Oriented Programming"
  - label: "Interface"
    value: "Console application"
  - label: "Storage"
    value: "In-memory (ArrayList)"
  - label: "Team"
    value: "LU_BigOmega"
explore:
  - label: "GitHub repository"
    url: "https://github.com/sourav-codes99/RescueLink"
---

## The problem

During disasters, coordinating incidents, volunteers, rescue operations and relief resources is difficult when the information lives in different places.

## What we built

**RescueLink** is a Java console application, built by Team LU_BigOmega for the Object Oriented Programming course at Leading University, that brings these activities together in one system.

## How it works

1. **Incident management:** register and track disaster incidents with location, affected people, priority and required skills.
2. **Volunteer registration:** keep volunteers' contact details, areas, skills and availability.
3. **Rescue mission coordination:** create, start and complete missions while tracking progress.
4. **Skill-based assignment:** assign available volunteers by required skills and check team capability before a mission starts.
5. **Relief inventory:** update stock, monitor low inventory and issue supplies to missions.
6. **Situation reports:** summarise incident status, mission progress, volunteer availability and inventory.

## OOP concepts applied

- **Encapsulation:** private fields with public getters and setters.
- **Inheritance and abstraction:** `Volunteer` extends an abstract `Person` class.
- **Polymorphism:** overriding `displayInfo()`.
- **Composition:** missions linked to incidents and assigned volunteers.
- **Collections and exception handling:** `ArrayList` for records; `try`/`catch` with `NumberFormatException` for input validation.

## Limitations and next steps

RescueLink currently runs in the console with in-memory storage. Possible extensions include web and mobile apps, a central database, GPS integration, emergency alerts and AI-assisted volunteer recommendations.

## Team

Sourav Mohon Biswas, Abdullah Al Mahfuz and Md. Mahfujul Islam Rayhan. Course teacher: Md. Jalal Uddin Chowdhury.
