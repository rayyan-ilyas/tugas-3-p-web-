# 👨‍🏫 PANDUAN UNTUK INSTRUKTUR

**File**: INSTRUCTOR_GUIDE.md  
**Untuk**: SUWANTO (Instruktur Praktikum)  
**Updated**: 2024

---

## 📋 OVERVIEW UNTUK INSTRUKTUR

Dokumen ini memberikan panduan lengkap untuk mengelola, mengajar, dan mengevaluasi **Modul Praktikum Autentikasi & Keamanan Route dengan Sistem Maju Jaya**.

---

## 🎯 TUJUAN PEMBELAJARAN

Setelah menyelesaikan modul ini, **mahasiswa mampu**:

### Kognitif (Knowledge)
- ✅ Memahami konsep autentikasi & authorization
- ✅ Mengerti password hashing & enkripsi
- ✅ Memahami session management
- ✅ Mengerti middleware & route protection
- ✅ Memahami database design untuk users

### Afektif (Attitude)
- ✅ Menyadari pentingnya security
- ✅ Peduli terhadap best practices
- ✅ Appreciate modern web technologies
- ✅ Termotivasi untuk belajar lebih lanjut

### Psikomotorik (Skills)
- ✅ Setup Next.js project
- ✅ Implement autentikasi system
- ✅ Create database structure
- ✅ Write secure code
- ✅ Debug & troubleshoot issues
- ✅ Deploy aplikasi

---

## 📚 STRUKTUR MODUL

### Modul 1: Autentikasi & Keamanan Route (3-4 Jam)
**Materi:**
- Database preparation & MySQL setup
- Library installation (NextAuth, bcryptjs)
- Auth configuration & provider setup
- Middleware & route protection
- Login UI & flow

**Deliverables:**
- Users table di database
- Auth core files (auth.js, auth.config.js, middleware.js)
- API route handler
- Login page
- Navbar dengan logout

**Assessment:**
- Test login berhasil/gagal ✓
- Test route protection ✓
- Test logout ✓
- Code review auth.js ✓

---

### Modul 2: Registrasi & Password Management (2-3 Jam)
**Materi:**
- Server actions untuk registrasi
- Input validation & duplicate check
- Password hashing concept
- UI registrasi dengan password strength
- Link navigasi login-register

**Deliverables:**
- registerUser server action
- Register page dengan form
- Password strength indicator
- Error handling untuk duplicate username

**Assessment:**
- Test registrasi berhasil ✓
- Test duplicate username error ✓
- Test password strength ✓
- UI responsiveness check ✓

---

## 📖 RESOURCE MATERIALS

### Untuk Mahasiswa (Dalam Folder Project)
- **QUICKSTART.md** - 5 menit setup
- **SETUP.md** - Detail setup guide
- **MODUL.md** - Learning modules lengkap
- **PROJECT_OVERVIEW.md** - Architecture
- **CHECKLIST.md** - Verification checklist
- **README.md** - General documentation
- **INDEX.md** - Navigation guide

### File yang Bisa Dipelajari
1. `auth.js` - Credentials provider setup
2. `auth.config.js` - Callbacks & config
3. `middleware.js` - Route protection
4. `libs/auth/action.js` - Server actions
5. `app/(auth)/login/page.jsx` - Login UI
6. `app/(auth)/register/page.jsx` - Register UI

---

## 🧑‍💻 TEACHING STRATEGY

### Pre-Class Preparation
**Mahasiswa harus sudah:**
- [ ] Baca QUICKSTART.md
- [ ] Baca SETUP.md bagian database
- [ ] Install Node.js & MySQL
- [ ] Download project template

### During Class

**Phase 1: Introduction (10 min)**
- Explain authentication concepts
- Show diagram login flow
- Demo aplikasi Maju Jaya

**Phase 2: Hands-on Setup (20 min)**
- Bersama setup database
- Bersama install packages
- Bersama run npm run dev
- Verifikasi semua berjalan

**Phase 3: Code Walkthrough (30 min)**
- Review auth.js structure
- Explain each line di authorize()
- Show database query process
- Demo bcryptjs hashing

**Phase 4: Testing & Debugging (20 min)**
- Bersama test login berhasil
- Bersama test login gagal
- Test route protection
- Debug jika ada error

**Phase 5: Practice (20 min)**
- Mahasiswa modify styling
- Add console.log untuk debug
- Test berbagai scenario
- Q&A session

---

## 🎯 LEARNING OUTCOMES ALIGNMENT

| Bloom Level | Aktivitas | Assessment |
|------------|----------|-----------|
| **Remember** | Memorize password hashing | Quiz konsep |
| **Understand** | Explain auth flow | Draw diagram |
| **Apply** | Implement login | Code review |
| **Analyze** | Debug failed login | Troubleshoot |
| **Evaluate** | Compare security approaches | Discussion |
| **Create** | Extend dengan 2FA | Mini project |

---

## 📊 ASSESSMENT CRITERIA

### Penilaian Formatif (During Modul)
- [ ] Understand concept discussion (20%)
- [ ] Code walkthrough participation (20%)
- [ ] Hands-on implementation (30%)
- [ ] Testing & debugging (30%)

### Penilaian Sumatif (After Modul)
- [ ] Database setup correct (15%)
- [ ] Auth system berfungsi (35%)
- [ ] Registration berfungsi (20%)
- [ ] Code quality & security (15%)
- [ ] Documentation & comments (15%)

### Success Criteria
```
✅ Login works dengan admin/admin123
✅ Registrasi works dengan validasi
✅ Route /product protected
✅ Logout works
✅ UI responsive
✅ Code has comments
✅ No console errors
```

---

## 🗓️ RECOMMENDED SCHEDULE

### Class Session 1 (3 Hours)
```
00:00-00:10  Introduction & overview
00:10-00:30  Database setup (together)
00:30-01:00  Code structure walkthrough
01:00-01:30  Implement login page
01:30-02:30  Testing & debugging
02:30-03:00  Q&A & wrap-up
```

### Home Assignment (2-3 Days)
```
- Implement registrasi
- Test all features
- Modify UI/styling
- Read MODUL.md full
- Prepare questions
```

### Class Session 2 (2 Hours)
```
00:00-00:15  Review assignment
00:15-00:45  Registrasi walkthrough
00:45-01:15  Password management discuss
01:15-01:45  Security best practices
01:45-02:00  Q&A & final wrap-up
```

---

## 💻 TECH STACK YANG DIAJARKAN

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Frontend** | Next.js 14 | 14+ | Framework |
| | React | 18+ | UI Library |
| | Tailwind CSS | 3+ | Styling |
| **Backend** | Next.js | 14+ | Server |
| | NextAuth.js | @beta | Auth |
| | bcryptjs | 2.4+ | Hashing |
| **Database** | MySQL | 5.7+ | Data |
| | mysql2 | 3+ | Driver |
| **Tools** | VS Code | Latest | Editor |
| | Node.js | 18+ | Runtime |
| | npm | Latest | Package |

---

## 🔧 TROUBLESHOOTING GUIDE

### Common Issues & Solutions

#### Issue 1: "Cannot find module mysql2"
**Solution:**
```bash
npm install mysql2
# atau cek npm list mysql2
```

#### Issue 2: "Database connection refused"
**Solution:**
- Check MySQL running
- Check .env.local correct
- Check firewall

#### Issue 3: "Login always fails"
**Solution:**
- Verify user demo inserted
- Check hash correct
- Test bcryptjs.compare manually

#### Issue 4: "Middleware redirect loop"
**Solution:**
- Restart dev server
- Clear browser cache
- Check auth.config.js authorized

#### Issue 5: "Password hashing timeout"
**Solution:**
- Wait process (bcryptjs slow)
- Check server resources
- Not use salt rounds > 12

---

## 📋 CHECKLIST UNTUK INSTRUKTUR

### Pre-Semester
- [ ] Setup demo project
- [ ] Test semua features
- [ ] Prepare slides/materials
- [ ] Create backup project
- [ ] Setup git repository

### During Class
- [ ] Check mahasiswa punya tools (Node, MySQL)
- [ ] Monitor setup progress
- [ ] Help jika ada stuck
- [ ] Note common mistakes
- [ ] Take attendance

### Post-Class
- [ ] Collect assignments
- [ ] Grade submissions
- [ ] Provide feedback
- [ ] Update materials jika perlu
- [ ] Prepare next session

---

## 👥 EXPECTED ISSUES & HOW TO HANDLE

### Mahasiswa Stuck Di Setup (20%)
**Solution:**
- Pair programming approach
- Setup template ready
- Prepared SQL script
- Common errors documented

### Mahasiswa Tidak Mengerti Konsep (15%)
**Solution:**
- Repeat with different explanation
- Show diagram/visual
- Demo live implementation
- Provide additional examples

### Mahasiswa Mau Extend (10%)
**Solution:**
- Provide bonus features list
- Guide dengan hints
- Encourage untuk coba
- Review if time permits

### Mahasiswa Mau Skip Parts (5%)
**Solution:**
- Explain importance
- Show in demo
- Link ke real-world usage
- Make it mandatory

---

## 🎓 EXTENSION IDEAS

### Jika Cepat Selesai (Bonus Activities)

**Level 1 (Easy):**
- Add edit profile page
- Add logout confirmation
- Add password validation rules
- Add email field

**Level 2 (Medium):**
- Add forgot password flow
- Add email verification
- Add change password
- Add user profile page

**Level 3 (Hard):**
- Add two-factor auth
- Add OAuth (Google login)
- Add activity logging
- Add admin dashboard

---

## 📚 REFERENCE MATERIALS

### Official Documentation
- https://nextjs.org/docs
- https://authjs.dev
- https://tailwindcss.com/docs
- https://dev.mysql.com/doc

### Helpful Articles
- "Password Hashing Best Practices" - OWASP
- "NextAuth.js Complete Guide" - Official Docs
- "Session Management Security" - Auth0 Blog
- "MySQL Best Practices" - MySQL Official

### Related Courses
- freeCodeCamp Next.js Course
- Next.js Official Tutorial
- NextAuth.js Official Workshop
- React Security Course

---

## 💡 TEACHING TIPS

### Effective Teaching Strategies

1. **Live Coding**
   - Type code live (not copy-paste)
   - Make mistakes intentionally
   - Show how to debug
   - Pause for questions

2. **Pair Programming**
   - Driver: student
   - Navigator: instructor
   - Take turns
   - Learn together

3. **Guided Discovery**
   - Give hints, not answers
   - Let students find solutions
   - Support with docs
   - Celebrate achievements

4. **Real-World Context**
   - Show usage in actual apps
   - Discuss security breaches
   - Link to business needs
   - Inspire with possibilities

---

## 📞 STUDENT SUPPORT

### Office Hours / Support Options
- [ ] Scheduled office hours
- [ ] Discord/Slack channel
- [ ] Email support
- [ ] GitHub issues
- [ ] Code review sessions

### Documentation Available
- Quick start guide ✓
- Detailed tutorials ✓
- Architecture docs ✓
- Troubleshooting guide ✓
- Code examples ✓

---

## 🏆 ASSESSMENT RUBRIC

### Implementation (50%)
| Criteria | Excellent | Good | Fair | Poor |
|----------|-----------|------|------|------|
| **Database** | Complete, optimized | Complete | Partial | Missing |
| **Auth System** | Secure, working | Working | Buggy | Not working |
| **Registration** | Full validation | Basic | Minimal | Missing |
| **UI/UX** | Polished, responsive | Good | Basic | Poor |

### Code Quality (25%)
| Criteria | Excellent | Good | Fair | Poor |
|----------|-----------|------|------|------|
| **Security** | Best practices | Mostly secure | Some gaps | Unsafe |
| **Organization** | Very clean | Clean | OK | Messy |
| **Comments** | Comprehensive | Good | Basic | Minimal |
| **Error Handling** | Complete | Good | Basic | Minimal |

### Documentation (15%)
| Criteria | Excellent | Good | Fair | Poor |
|----------|-----------|------|------|------|
| **Setup Guide** | Clear, complete | Good | Basic | Missing |
| **Code Comments** | Extensive | Good | Basic | Minimal |
| **README** | Comprehensive | Good | Basic | Missing |

### Participation (10%)
| Criteria | Excellent | Good | Fair | Poor |
|----------|-----------|------|------|------|
| **Attendance** | 100% | >90% | >80% | <80% |
| **Engagement** | Very active | Active | Passive | Absent |
| **Questions** | Insightful | Relevant | Few | None |

---

## 📈 EXPECTED OUTCOMES STATISTICS

### Completion Rate
- **Expected**: 90-95% complete full modul
- **Typical**: 85-90% implement all features
- **Some**: 75-85% dengan assistance
- **Few**: <75% incomplete

### Grade Distribution
- **A (90-100)**: 20-30% (excellent understanding & implementation)
- **B (80-89)**: 40-50% (good understanding & implementation)
- **C (70-79)**: 15-25% (basic understanding & implementation)
- **D (60-69)**: 5-10% (minimal understanding)
- **F (<60)**: <5% (did not complete)

---

## 🎯 SUCCESS INDICATORS

### Project is Successful When:
✅ 90%+ mahasiswa complete all features  
✅ 80%+ mahasiswa understand concepts  
✅ 85%+ code passes security review  
✅ 100% can explain auth flow  
✅ 95%+ can deploy to production  

---

## 📞 COMMUNICATION TEMPLATE

### Email untuk Mahasiswa
```
Subject: [IMPORTANT] Modul Praktikum Autentikasi - Setup Instructions

Dear Mahasiswa,

Selamat datang di modul Autentikasi & Keamanan Route.

BEFORE CLASS:
1. Baca file QUICKSTART.md (5 min)
2. Setup database (lihat SETUP.md)
3. Install npm packages
4. Siapkan pertanyaan

RESOURCES:
- Dokumentasi lengkap di folder project
- Video tutorial: [link jika ada]
- Q&A: [discord/slack channel]

See you in class!
Best,
Instruktur
```

### Feedback Template
```
### Feedback untuk Student Assignment

**Strengths:**
- ✅ Database struktur correct
- ✅ Auth system secure
- ✅ UI responsive

**Areas for Improvement:**
- Add more comments di code
- Error handling bisa lebih lengkap
- Consider adding password reset feature

**Grade: 85/100**

Keep up good work!
```

---

## 🔄 CONTINUOUS IMPROVEMENT

### Collect Feedback
- Post-course survey
- Mid-course check-in
- Student suggestions
- Pain points identification

### Iterate
- Update materials based on feedback
- Adjust pacing & timing
- Add better examples
- Improve documentation

### Share with Peers
- Document lessons learned
- Create improvement notes
- Share resources
- Collaborate with other instructors

---

## 📝 NOTES FOR NEXT SEMESTER

**Space untuk notes dari pengalaman mengajar:**

```
[Instruktur bisa isi dari pengalaman teaching]

Catatan:
- 
- 
- 
```

---

## ✨ FINAL NOTES

### Tujuan Utama Modul Ini:
1. Teach security-first development
2. Build production-ready code
3. Create confident developers
4. Inspire lifelong learning

### Make It Engaging:
- Connect to real-world security issues
- Show industry best practices
- Celebrate achievements
- Make it fun!

### Remember:
- Not all students learn at same pace
- Support berbeda untuk setiap student
- Celebrate progress, not perfection
- Plant seeds untuk future learning

---

## 📞 CONTACT & SUPPORT

**For Questions atau Suggestions:**
- Check project documentation
- Review MODUL.md for details
- Email untuk urgent issues
- Share feedback untuk improvement

---

## 🙏 THANK YOU

Thank you untuk mengajar modul ini dan inspiring next generation developers!

**Let's make security matter! 🛡️**

---

**Versi**: 1.0.0  
**Untuk**: SUWANTO  
**Updated**: 2024

**Selamat Mengajar! 👨‍🏫✨**
