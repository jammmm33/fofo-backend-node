# 🤖 FOPOFO - API Backend (Node.js)

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/) [![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/) [![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/) [![AWS S3](https://img.shields.io/badge/AWS_S3-569A31?style=for-the-badge&logo=amazons3&logoColor=white)](https://aws.amazon.com/s3/)

> FOPOFO 프로젝트의 사용자 인증, 파일 업로드, 데이터 관리를 전담하는 Node.js 백엔드 서버입니다.

-  **🔗 웹 배포 링크:** https://staging.d1dbfs3o76ym6j.amplifyapp.com/

<br>

## **📜 주요 역할**

이 서버는 FOPOFO 서비스의 핵심 데이터와 사용자 정보를 관리하는 마이크로서비스입니다. 주 역할은 다음과 같습니다.

-   **사용자 인증:** JWT(JSON Web Token)를 사용한 회원가입 및 로그인 기능을 제공합니다.
-   **파일 업로드 및 관리:** `multer-s3`를 사용하여 사용자가 업로드하는 모든 파일(이미지, 비디오, PDF 등)을 AWS S3에 안전하게 저장합니다.
-   **데이터 관리:** 업로드된 파일의 메타데이터와 사용자 정보를 MongoDB에 기록하고, 조회, 수정, 삭제하는 API를 제공합니다.
-   **보안:** Presigned URL을 생성하여 비공개(private)로 저장된 S3 파일에 대해 안전한 임시 접근 권한을 부여합니다.

## **🛠️ 기술 스택**

-   **`Node.js`** / **`Express.js`**: 비동기 웹 프레임워크
-   **`MongoDB`**: NoSQL 데이터베이스
-   **`AWS S3`**: 클라우드 파일 스토리지
-   **`JWT (JSON Web Token)`**: 사용자 인증
-   **`Multer` / `multer-s3`**: 파일 업로드 처리
-   **배포:** `AWS Elastic Beanstalk`

## **⚙️ 주요 API 엔드포인트**

-   **`/api/auth`**: 회원가입, 로그인 등 사용자 인증 관련 API
-   **`/api/upload/:type`**: 이미지, 비디오 등 타입별 파일 업로드 API
-   **`/api/user-upload`**: 로그인된 사용자의 파일 조회, 수정, 삭제 API
-   **`/api/public`**: 외부 공유를 위한 공개 포트폴리오 데이터 조회 API

<br>
