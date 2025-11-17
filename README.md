### Chatt App
- MERN + Socket.io + TailwindCSS + Daisy UI
- Authentication and Authorization with JWT
- Real-time messaging with Socket.io
- Online user status, total users and total message count
- Global State mangement with Zustand
- Cloudinary for image

### Clone repository
```bash
git clone https://github.com/RaviKiran-061/chattapp-mern.git
cd chattapp-mern
```
### Copy .env.example file and edit
```bash
cp .env.example .env
```
### or make .env file into backend folder and copy these ENV
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database (mongoDB)
MONGODB_URI=...

# JWT Authentication
JWT_SECRET=...

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```
### Build the app, it also installs necessary modules
```bash
npm run build
```
### Run the application
```bash
npm start
```


