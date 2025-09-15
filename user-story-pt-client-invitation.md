# User Story: PT Client Invitation and Onboarding

## As a Personal Trainer (PT)

I want to be able to invite clients to join the application
So that I can onboard new clients and track their progress

## Acceptance Criteria

### Personal Trainer Authentication Flow

- **Given** a Personal Trainer wants to access the application
- **When** they first visit the app
- **Then** they are prompted to enter their name
- **And** they are prompted to enter their phone number
- **And** they can select "Personal Trainer" as their type
- **And** they receive an OTP via SMS
- **And** they can verify their phone number with the OTP
- **And** they are logged in as a Personal Trainer

### PT Client Management Flow

- **Given** I am a logged-in PT
- **When** I want to add a new client
- **Then** I can either enter the client's phone number manually
- **Or** I can import contacts from my device
- **And** I can select the client from the list
- **And** I can generate an invite link for the selected client
- **And** I can send this link to the client via their preferred method (SMS, email, etc.)
- **And** I can add multiple clients using the same process

### Client Onboarding Flow

- **Given** a client receives an invite link from their PT
- **When** they click the invite link
- **Then** they are prompted to install the app (if not already installed)
- **And** after installation, they can enter the app
- **And** they are prompted to enter their name
- **And** they are prompted to enter their phone number
- **And** they receive an OTP via SMS
- **And** they can verify their phone number with the OTP
- **And** they are automatically logged in as a client
- **And** after first login, they must answer a questionnaire
- **And** they can complete their account setup

### Client Questionnaire Flow

- **Given** a client has completed their first login
- **When** they access the app for the first time
- **Then** they are presented with a mandatory questionnaire
- **And** they must answer all required questions before proceeding
- **And** they can access the main app features after completing the questionnaire

### PT Client Visibility

- **Given** a client has completed the onboarding process
- **When** the PT logs into their dashboard
- **Then** the PT can see all their clients as a list
- **And** the PT can view each client's basic information and responses
- **And** the PT can manage multiple clients from the same interface

## User Story Details

**Epic:** Client Management
**Story Points:** 8
**Priority:** High
**Sprint:** 1

## Technical Requirements

### Authentication System

- Name and phone number input and validation
- OTP generation and SMS delivery
- OTP verification and validation
- Type selection for Personal Trainers (PT)
- Session management and user state
- Invite link validation and client auto-assignment
- App installation prompt for clients

### PT Side

- Name and phone number registration
- Type selection (Personal Trainer)
- Contact import functionality
- Manual client phone number entry
- Client selection interface
- Invite link generation functionality
- Client management dashboard
- Real-time client list updates
- Multiple client management
- Role-based access control

### Client Side

- App installation prompt and redirection
- Invite link validation
- Name entry form
- Phone number verification flow
- Automatic client type assignment
- Post-login questionnaire system
- Mandatory questionnaire completion
- Account creation and login

### Data Flow

- Personal Trainers enter name, phone number, and select type during registration
- Clients can only access the app through PT invitation links
- Clients are prompted to install the app before accessing
- Phone numbers must be verified before account creation
- Clients are automatically assigned the "Client" type via invitation
- Personal Trainers select their type during initial registration
- User types are stored and enforced throughout the application
- Invite links should be unique and time-limited
- Client data should sync to PT dashboard upon completion
- Multiple clients can be managed by a single PT
- Secure data transmission for client information and OTP codes

## Definition of Done

- [ ] Personal Trainers can enter name, phone number, and select type
- [ ] Personal Trainers can receive and verify OTP
- [ ] PT can import contacts from device
- [ ] PT can manually enter client phone numbers
- [ ] PT can select clients and generate invite links
- [ ] PT can send invite links via SMS/email
- [ ] PT can add multiple clients
- [ ] Invite links are unique and secure
- [ ] Clients are prompted to install app when clicking invite link
- [ ] Clients can only access the app through invitation links
- [ ] Client can enter name and phone number after app installation
- [ ] Client can complete phone verification (no type selection needed)
- [ ] Client can complete onboarding questionnaire
- [ ] PT can see all clients as a list in dashboard
- [ ] PT can view individual client information and responses
- [ ] All data is properly validated and stored
- [ ] Error handling for invalid/expired links and OTP failures
- [ ] Mobile-responsive design for authentication and client onboarding
- [ ] Type-based access control is enforced
