// المتغيرات العامة
let selectedCategory = '';
let selectedSymptoms = [];
let patientData = {};

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initializeCategories();
    validatePatientData();
});

// تهيئة عرض فئات الأعراض
function initializeCategories() {
    const container = document.getElementById('symptomCategories');
    const categories = Object.keys(medicalKnowledge);
    
    const categoryInfo = {
        kidney_stones: { icon: 'fas fa-kidney', color: '#e74c3c' },
        urinary_infection: { icon: 'fas fa-bacteria', color: '#f39c12' },
        prostate_disorders: { icon: 'fas fa-male', color: '#9b59b6' },
        erectile_dysfunction: { icon: 'fas fa-heart', color: '#e91e63' },
        urinary_incontinence: { icon: 'fas fa-tint', color: '#3498db' }
    };

    container.innerHTML = categories.map(category => {
        const info = categoryInfo[category];
        const categoryName = medicalKnowledge[category].name;
        return `
            <div class="category-card" onclick="selectCategory('${category}')" style="background: linear-gradient(135deg, ${info.color} 0%, ${info.color}dd 100%);">
                <i class="${info.icon}" style="font-size: 2.5rem; margin-bottom: 15px; opacity: 0.9;"></i>
                <h4>${categoryName}</h4>
                <p>اضغط لاختيار أعراض ${categoryName}</p>
            </div>
        `;
    }).join('');
}

// اختيار فئة الأعراض
function selectCategory(category) {
    selectedCategory = category;
    selectedSymptoms = [];
    
    // إظهار قسم الأعراض وإخفاء فئات الأعراض
    document.getElementById('symptomsSection').classList.remove('hidden');
    
    // عرض أعراض الفئة المختارة
    displaySymptoms(category);
    
    // التمرير إلى قسم الأعراض
    document.getElementById('symptomsSection').scrollIntoView({ behavior: 'smooth' });
}

// عرض الأعراض
function displaySymptoms(category) {
    const container = document.getElementById('symptomsContainer');
    const symptoms = getSymptomsByCategory(category);
    
    container.innerHTML = `
        <div class="symptoms-grid">
            ${Object.keys(symptoms).map(symptomKey => {
                const symptom = symptoms[symptomKey];
                return `
                    <div class="symptom-card" onclick="toggleSymptom(this, '${symptomKey}');">
                        <div class="symptom-name">${symptom.name}</div>
                        <div class="symptom-description">${symptom.description}</div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// تبديل اختيار الأعراض
function toggleSymptom(element, symptomKey) {
    if (selectedSymptoms.includes(symptomKey)) {
        selectedSymptoms = selectedSymptoms.filter(s => s !== symptomKey);
        element.classList.remove('selected');
    } else {
        selectedSymptoms.push(symptomKey);
        element.classList.add('selected');
    }
}

// التحقق من صحة بيانات المريض
function validatePatientData() {
    const name = document.getElementById('patientName');
    const age = document.getElementById('age');
    const gender = document.getElementById('gender');
    
    [name, age, gender].forEach(input => {
        input.addEventListener('input', checkPatientData);
    });
}

function checkPatientData() {
    const name = document.getElementById('patientName').value.trim();
    const age = document.getElementById('age').value;
    const gender = document.getElementById('gender').value;
    
    if (name && age && gender) {
        patientData = { name, age: parseInt(age), gender };
        return true;
    }
    return false;
}

// توليد التشخيصات
function generateDiagnoses() {
    if (!checkPatientData()) {
        alert('يرجى إدخال البيانات الأساسية للمريض أولاً');
        return;
    }
    
    if (selectedSymptoms.length === 0) {
        alert('يرجى اختيار الأعراض أولاً');
        return;
    }
    
    // إظهار شاشة التحميل
    document.getElementById('loadingSection').classList.remove('hidden');
    
    // محاكاة التحليل الذكي
    setTimeout(() => {
        const diagnoses = analyzeSymptoms();
        displayDiagnoses(diagnoses);
        
        // إخفاء شاشة التحميل
        document.getElementById('loadingSection').classList.add('hidden');
        
        // إظهار النتائج
        document.getElementById('resultsSection').classList.remove('hidden');
        document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
    }, 2000);
}

// تحليل الأعراض وتوليد التشخيصات
function analyzeSymptoms() {
    const diagnoses = getDiagnosesByCategory(selectedCategory);
    const possibleDiagnoses = [];
    
    // التحقق من التشخيصات الطارئة أولاً (70% تطابق)
    diagnoses.emergency.forEach(diagnosis => {
        const matches = diagnosis.criteria.filter(criterion => 
            selectedSymptoms.includes(criterion)
        ).length;
        
        if (matches >= Math.ceil(diagnosis.criteria.length * 0.7)) {
            possibleDiagnoses.push({
                ...diagnosis,
                urgency: 'emergency',
                confidence: Math.round((matches / diagnosis.criteria.length) * 100)
            });
        }
    });
    
    // التحقق من التشخيصات العاجلة (60% تطابق)
    diagnoses.urgent.forEach(diagnosis => {
        const matches = diagnosis.criteria.filter(criterion => 
            selectedSymptoms.includes(criterion)
        ).length;
        
        if (matches >= Math.ceil(diagnosis.criteria.length * 0.6)) {
            possibleDiagnoses.push({
                ...diagnosis,
                urgency: 'urgent',
                confidence: Math.round((matches / diagnosis.criteria.length) * 100)
            });
        }
    });
    
    // التحقق من التشخيصات الروتينية (50% تطابق)
    diagnoses.routine.forEach(diagnosis => {
        const matches = diagnosis.criteria.filter(criterion => 
            selectedSymptoms.includes(criterion)
        ).length;
        
        if (matches >= Math.ceil(diagnosis.criteria.length * 0.5)) {
            possibleDiagnoses.push({
                ...diagnosis,
                urgency: 'routine',
                confidence: Math.round((matches / diagnosis.criteria.length) * 100)
            });
        }
    });
    
    // ترتيب حسب الثقة واختيار أفضل 3 تشخيصات
    possibleDiagnoses.sort((a, b) => b.confidence - a.confidence);
    return possibleDiagnoses.slice(0, 3);
}

// عرض التشخيصات
function displayDiagnoses(diagnoses) {
    const container = document.getElementById('diagnosesContainer');
    
    if (diagnoses.length === 0) {
        container.innerHTML = `
            <div class="diagnosis-card routine">
                <div class="diagnosis-title">لا توجد تشخيصات واضحة</div>
                <p>بناءً على الأعراض المختارة، لا توجد تشخيصات واضحة. يرجى مراجعة الطبيب لإجراء فحص سريري شامل.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = diagnoses.map(diagnosis => {
        const urgencyClass = diagnosis.urgency;
        const confidenceClass = diagnosis.confidence >= 80 ? 'confidence-high' : 
                              diagnosis.confidence >= 60 ? 'confidence-medium' : 'confidence-low';
        
        return `
            <div class="diagnosis-card ${urgencyClass}">
                <div class="diagnosis-title">${diagnosis.name}</div>
                <div class="confidence-badge ${confidenceClass}">
                    نسبة الثقة: ${diagnosis.confidence}%
                </div>
                <p>${diagnosis.description}</p>
                <div class="urgency-indicator urgency-${diagnosis.urgency}">
                    ${diagnosis.urgency === 'emergency' ? 'طارئ' : 
                      diagnosis.urgency === 'urgent' ? 'عاجل' : 'روتيني'}
                </div>
            </div>
        `;
    }).join('');
    
    // عرض التحاليل الموصى بها
    displayRecommendedTests(diagnoses);
}

// عرض التحاليل الموصى بها
function displayRecommendedTests(diagnoses) {
    const container = document.getElementById('testsContainer');
    const patientAge = patientData.age;
    const patientGender = patientData.gender;
    
    // تحديد أعلى درجة طوارئ
    const maxUrgency = Math.max(...diagnoses.map(d => 
        d.urgency === 'emergency' ? 3 : 
        d.urgency === 'urgent' ? 2 : 1
    ));
    
    const urgencyLevel = maxUrgency === 3 ? 'emergency' : 
                        maxUrgency === 2 ? 'urgent' : 'routine';
    
    const tests = getTestsByCategoryAndUrgency(selectedCategory, urgencyLevel);
    
    // تخصيص التحاليل حسب العمر والجنس
    let customLabTests = [...tests.lab];
    let customImagingTests = [...tests.imaging];
    
    // إضافة تحاليل خاصة بالعمر
    if (patientAge > 50 && selectedCategory === 'prostate_disorders') {
        if (!customLabTests.includes("PSA (Prostate Specific Antigen)")) {
            customLabTests.push("PSA (Prostate Specific Antigen) - خاص لمن فوق 50 سنة");
        }
    }
    
    if (patientAge > 40 && selectedCategory === 'erectile_dysfunction') {
        if (!customLabTests.includes("Testosterone")) {
            customLabTests.push("Testosterone - خاص لمن فوق 40 سنة");
        }
    }
    
    // إضافة تحاليل خاصة بالجنس
    if (patientGender === 'female' && selectedCategory === 'urinary_infection') {
        customLabTests.push("زرع بول مع تحليل حساسية للمضادات الحيوية");
    }
    
    container.innerHTML = `
        <div class="tests-section">
            <h5><i class="fas fa-flask"></i> التحاليل المعملية الموصى بها:</h5>
            ${customLabTests.map(test => `
                <div class="test-item">${test}</div>
            `).join('')}
        </div>
        
        <div class="tests-section">
            <h5><i class="fas fa-x-ray"></i> التصوير الطبي الموصى به:</h5>
            ${customImagingTests.map(test => `
                <div class="test-item">${test}</div>
            `).join('')}
        </div>
    `;
}

// تصدير التقرير كصورة
function exportReport() {
    const reportData = {
        patient: patientData,
        symptoms: selectedSymptoms,
        category: selectedCategory,
        categoryName: getCategoryName(selectedCategory),
        diagnoses: Array.from(document.querySelectorAll('.diagnosis-card')).map(card => ({
            name: card.querySelector('.diagnosis-title').textContent,
            confidence: card.querySelector('.confidence-badge').textContent,
            description: card.querySelector('p').textContent,
            urgency: card.querySelector('.urgency-indicator').textContent
        })),
        tests: {
            lab: Array.from(document.querySelectorAll('.tests-section:first-of-type .test-item')).map(item => item.textContent),
            imaging: Array.from(document.querySelectorAll('.tests-section:last-of-type .test-item')).map(item => item.textContent)
        }
    };
    
    // إنشاء صورة للتقرير
    generateReportImage(reportData);
}

// توليد صورة التقرير
function generateReportImage(reportData) {
    const canvas = document.getElementById('reportCanvas');
    const ctx = canvas.getContext('2d');
    
    // تعيين خلفية بيضاء
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // إعداد الخط
    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 24px Tajawal';
    ctx.textAlign = 'right';
    
    let y = 50;
    
    // عنوان التقرير
    ctx.fillText('تقرير التشخيص الطبي', canvas.width - 50, y);
    y += 40;
    
    // بيانات المريض
    ctx.font = '18px Tajawal';
    ctx.fillText(`اسم المريض: ${reportData.patient.name}`, canvas.width - 50, y);
    y += 30;
    ctx.fillText(`العمر: ${reportData.patient.age} سنة`, canvas.width - 50, y);
    y += 30;
    ctx.fillText(`الجنس: ${reportData.patient.gender === 'male' ? 'ذكر' : 'أنثى'}`, canvas.width - 50, y);
    y += 30;
    ctx.fillText(`فئة الأعراض: ${reportData.categoryName}`, canvas.width - 50, y);
    y += 50;
    
    // التشخيصات
    ctx.font = 'bold 20px Tajawal';
    ctx.fillText('التشخيصات المحتملة:', canvas.width - 50, y);
    y += 40;
    
    ctx.font = '16px Tajawal';
    reportData.diagnoses.forEach(diagnosis => {
        ctx.fillText(`• ${diagnosis.name} (${diagnosis.confidence})`, canvas.width - 50, y);
        y += 25;
        ctx.fillText(`  ${diagnosis.description}`, canvas.width - 70, y);
        y += 25;
        ctx.fillText(`  درجة الطوارئ: ${diagnosis.urgency}`, canvas.width - 70, y);
        y += 40;
    });
    
    // التحاليل الموصى بها
    ctx.font = 'bold 20px Tajawal';
    ctx.fillText('التحاليل الموصى بها:', canvas.width - 50, y);
    y += 40;
    
    ctx.font = '16px Tajawal';
    ctx.fillText('التحاليل المعملية:', canvas.width - 50, y);
    y += 30;
    reportData.tests.lab.forEach(test => {
        ctx.fillText(`• ${test}`, canvas.width - 70, y);
        y += 25;
    });
    
    y += 20;
    ctx.fillText('التصوير الطبي:', canvas.width - 50, y);
    y += 30;
    reportData.tests.imaging.forEach(test => {
        ctx.fillText(`• ${test}`, canvas.width - 70, y);
        y += 25;
    });
    
    // تحميل الصورة
    canvas.toBlob(function(blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `تقرير_تشخيص_${reportData.patient.name}_${new Date().toLocaleDateString('ar-EG')}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });
}

// مشاركة التقرير على واتساب
function shareOnWhatsApp() {
    const patientName = patientData.name;
    const categoryName = getCategoryName(selectedCategory);
    const date = new Date().toLocaleDateString('ar-EG');
    
    const message = `
تقرير تشخيص طبي - دكتور محمد عماد الفقي

مريض: ${patientName}
التاريخ: ${date}
فئة الأعراض: ${categoryName}

تم إنشاء التشخيص بناءً على الأعراض المدخلة.
يرجى مراجعة الطبيب لإجراء الفحص السريري اللازم.

للاطلاع على التقرير الكامل، يرجى زيارة العيادة.
    `.trim();
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}