# Track Routine - Shared Household Management System

A modern web application designed to automate and streamline the distribution and tracking of household tasks and expenses among people living together in shared spaces such as dormitories, apartments, or co-living houses.

## Project Overview

Living with others often creates challenges in organizing daily responsibilities and maintaining order. People may forget whose turn it is to take out the trash, clean, or pay bills. This lack of organization can lead to misunderstandings, conflicts, and decreased comfort and efficiency.

**Track Routine** solves these problems by providing a comprehensive platform that automates task distribution, ensures transparency, sends timely reminders, and simplifies bill management—making shared living more harmonious and organized.

##  Key Features

### Authentication System
- User registration and login
- Role-based access control (Admin/User)
- Secure credential management

###  Admin Dashboard
- **Group Management**: Create and manage living groups with unique access codes
- **Task Management**: 
  - Create and assign tasks to specific members
  - Set task frequency (Daily, Weekly, Monthly)
  - Track task completion status
  - Delete or modify tasks
- **Bill Management**:
  - Add shared expenses (rent, utilities, etc.)
  - Automatic bill splitting among group members
  - Track payment status for each member
  - Set payment due dates
- **Member Overview**: View all group members and their roles
- **Real-time Statistics**: Monitor active tasks, pending bills, and member count

### User Dashboard
- **Group Access**: Join groups using unique invitation codes
- **Task Tracking**:
  - View assigned tasks
  - Mark tasks as complete
  - Track task history and progress
- **Bill Payments**:
  - View individual payment amounts
  - Confirm bill payments
  - Track payment history
- **Progress Visualization**:
  - Visual progress bars for task completion
  - Bill payment tracking
  - Personal statistics dashboard

## Problem Statement

In shared living environments, residents face several recurring challenges:

- **Lack of accountability**: Tasks are forgotten or left incomplete with no transparent record
- **Unfair workload distribution**: Some residents perform more tasks than others, creating resentment
- **Communication breakdowns**: Verbal agreements are easily forgotten or misunderstood
- **Financial confusion**: Manual bill splitting is time-consuming and error-prone
- **Inefficient coordination**: Organizing recurring tasks requires constant manual planning

Track Routine addresses all these issues through automation, transparency, and user-friendly design.

## Technology Stack

- **Frontend Framework**: React 18
- **UI Components**: Lucide React Icons
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState)
- **Design Pattern**: Component-based architecture

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Modern web browser

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/track-routine.git
cd track-routine
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

### Demo Credentials

For testing purposes, you can use these demo accounts:

**Admin Account:**
- Email: `admin@test.com`
- Password: `admin123`

**User Account:**
- Email: `user@test.com`
- Password: `user123`

## Usage Guide

### For Administrators

1. **Create a Group**:
   - Log in with admin credentials
   - Enter a group name (e.g., "Apartment 404")
   - System generates a unique group code
   - Share the code with roommates

2. **Add Tasks**:
   - Fill in task title
   - Select frequency (Daily/Weekly/Monthly)
   - Assign to a specific member
   - Set due date
   - Click "Add Task"

3. **Add Bills**:
   - Enter bill title (e.g., "Rent", "Utilities")
   - Input total amount
   - Set due date
   - System automatically splits among members
   - Click "Add Bill"

4. **Monitor Progress**:
   - View task completion status
   - Check bill payment status for all members
   - Track group statistics in real-time

### For Users

1. **Join a Group**:
   - Register or log in
   - Enter the group code provided by admin
   - Click "Join"

2. **Complete Tasks**:
   - View assigned tasks in your dashboard
   - Click the checkbox to mark tasks complete
   - Track your completion progress

3. **Pay Bills**:
   - View your share of each bill
   - Click "Pay" to confirm payment
   - Track payment history

4. **Monitor Progress**:
   - View task completion percentage
   - Track bill payment status
   - See group information

## Design Features

- **Modern Gradient Design**: Blue-to-purple color scheme throughout the interface
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Intuitive Navigation**: Clear separation between admin and user interfaces
- **Visual Feedback**: Color-coded status indicators (green for completed/paid, gray for pending)
- **Smooth Animations**: Hover effects and transitions for better user experience
- **Progress Visualization**: Interactive progress bars for tracking completion


## Core Processes

1. User creates or joins a group
2. Admin assigns tasks and adds bills
3. Tasks are distributed among members
4. System sends notifications for upcoming/overdue items
5. Users mark tasks as complete and confirm payments
6. System tracks and displays progress and history

## Target Audience

- **Students** in dormitories
- **Young professionals** in shared apartments
- **Co-living communities**
- **Families** managing household responsibilities
- **Any group** of 2-10 people sharing living spaces

## Team

**COMSE-23 Team Members:**
- Bermet Temirbaeva
- Shakhnaza Mamirova
- Albina Mamadalieva
- Saltanat Kydykbekova