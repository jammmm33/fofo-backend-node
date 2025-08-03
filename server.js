const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');
const path = require('path');
const passport = require('./config/passport');

dotenv.config();
connectDB();

const app = express();

app.use(passport.initialize());

// ✅ 1. CORS 설정을 환경 변수를 사용하도록 수정합니다.
// 나중에 Amplify 배포 후 얻게 될 프론트엔드 URL을 .env 파일과 AWS에 설정해야 합니다.
const corsOptions = {
  origin: process.env.FRONTEND_URL, 
  credentials: true,
};
app.use(cors(corsOptions));

app.use(express.json());

// 라우트 설정
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const userUploadRoutes = require('./routes/userUploadRoutes');
const googleAuthRoutes = require('./routes/googleAuthRoutes');
const publicRoutes = require('./routes/publicRoutes');

app.use('/api/public', publicRoutes);
app.use('/uploads', express.static('uploads'));
app.use('/api/auth', googleAuthRoutes);
app.use('/api/auth', authRoutes); // ✅ signup, login 경로를 위해 authRoutes 사용
app.use('/api/users', userRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/user-upload', userUploadRoutes);


// ✅ 2. PORT 설정을 AWS Elastic Beanstalk 환경에 맞게 수정합니다.
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Node.js 서버 실행 중: 포트 ${PORT}`);
});