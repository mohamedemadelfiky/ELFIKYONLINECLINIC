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

// Enhanced Report Generation with Table and Colors
function generateReportImage(reportData) {
    const canvas = document.getElementById('reportCanvas');
    if (!canvas) {
        // Create canvas if it doesn't exist
        const newCanvas = document.createElement('canvas');
        newCanvas.id = 'reportCanvas';
        newCanvas.width = 1200;
        newCanvas.height = 1600;
        document.body.appendChild(newCanvas);
    }
    
    const ctx = canvas.getContext('2d');
    canvas.width = 1200;
    canvas.height = 1600;
    
    // Color scheme for medical report
    const colors = {
        emergency: '#dc2626',    // Red
        urgent: '#f97316',       // Orange
        routine: '#10b981',      // Green
        header: '#1f3a68',       // Dark Blue
        border: '#e5e7eb',       // Light Gray
        text: '#1f2937',         // Dark Gray
        lightBg: '#f9fafb'       // Very Light Gray
    };
    
    let y = 30;
    const padding = 40;
    const lineHeight = 25;
    const tableWidth = canvas.width - (padding * 2);
    
    // Helper function to draw text
    function drawText(text, x, yPos, fontSize = 14, fontWeight = 'normal', color = colors.text) {
        ctx.fillStyle = color;
        ctx.font = `${fontWeight} ${fontSize}px 'Cairo', Arial, sans-serif`;
        ctx.textAlign = 'right';
        ctx.fillText(text, x, yPos);
    }
    
    // Helper function to draw a rectangle
    function drawRect(x, yPos, width, height, fillColor, strokeColor = null) {
        ctx.fillStyle = fillColor;
        ctx.fillRect(x, yPos, width, height);
        if (strokeColor) {
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = 1;
            ctx.strokeRect(x, yPos, width, height);
        }
    }
    
    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Header with clinic info
    drawRect(0, 0, canvas.width, 120, colors.header);
    drawText('تقرير التشخيص الطبي', canvas.width - padding, y + 20, 28, 'bold', '#ffffff');
    drawText('عيادة د.محمد عماد الفقي', canvas.width - padding, y + 50, 16, 'normal', '#e0f2fe');
    drawText('استشاري جراحة ومناظير المسالك البولية وأمراض الذكورة', canvas.width - padding, y + 75, 12, 'normal', '#e0f2fe');
    
    y = 150;
    
    // Patient Information Section
    drawText('بيانات المريض', canvas.width - padding, y, 16, 'bold', colors.header);
    y += 35;
    
    const patientInfoData = [
        { label: 'اسم المريض:', value: reportData.patient.name },
        { label: 'العمر:', value: `${reportData.patient.age} سنة` },
        { label: 'الجنس:', value: reportData.patient.gender === 'male' ? 'ذكر' : 'أنثى' },
        { label: 'فئة الأعراض:', value: reportData.categoryName }
    ];
    
    patientInfoData.forEach((item, index) => {
        const bgColor = index % 2 === 0 ? '#ffffff' : colors.lightBg;
        drawRect(padding, y - 18, tableWidth, 25, bgColor, colors.border);
        drawText(item.value, canvas.width - padding - 10, y, 13, 'normal', colors.text);
        drawText(item.label, padding + 20, y, 13, 'bold', colors.header);
        y += 30;
    });
    
    y += 15;
    
    // Diagnoses Section
    drawText('التشخيصات المحتملة', canvas.width - padding, y, 16, 'bold', colors.header);
    y += 35;
    
    reportData.diagnoses.forEach((diagnosis, index) => {
        // Determine color based on urgency
        let urgencyColor = colors.routine;
        let urgencyText = 'روتيني';
        if (diagnosis.urgency === 'emergency') {
            urgencyColor = colors.emergency;
            urgencyText = 'طارئ';
        } else if (diagnosis.urgency === 'urgent') {
            urgencyColor = colors.urgent;
            urgencyText = 'عاجل';
        }
        
        // Diagnosis header with color indicator
        drawRect(padding, y - 18, 8, 25, urgencyColor);
        drawRect(padding + 8, y - 18, tableWidth - 8, 25, colors.lightBg, colors.border);
        drawText(diagnosis.name, canvas.width - padding - 10, y, 13, 'bold', urgencyColor);
        y += 30;
        
        // Confidence and urgency
        drawRect(padding, y - 15, tableWidth, 22, '#ffffff', colors.border);
        drawText(`نسبة الثقة: ${diagnosis.confidence}% | درجة الطوارئ: ${urgencyText}`, canvas.width - padding - 10, y, 11, 'normal', colors.text);
        y += 27;
        
        // Description with bullet points
        const descriptionLines = diagnosis.description.split('\n');
        descriptionLines.forEach(line => {
            if (line.trim()) {
                drawRect(padding, y - 15, tableWidth, 22, '#ffffff', colors.border);
                drawText(`• ${line.trim()}`, canvas.width - padding - 20, y, 11, 'normal', colors.text);
                y += 22;
            }
        });
        
        y += 8;
    });
    
    y += 10;
    
    // Recommended Tests Section
    drawText('التحاليل والتصوير الموصى به', canvas.width - padding, y, 16, 'bold', colors.header);
    y += 35;
    
    // Lab Tests
    drawText('التحاليل المعملية:', canvas.width - padding, y, 13, 'bold', colors.header);
    y += 28;
    
    reportData.tests.lab.forEach((test, index) => {
        const bgColor = index % 2 === 0 ? '#ffffff' : colors.lightBg;
        drawRect(padding, y - 15, tableWidth, 22, bgColor, colors.border);
        drawText(`• ${test}`, canvas.width - padding - 20, y, 11, 'normal', colors.text);
        y += 22;
    });
    
    y += 15;
    
    // Imaging Tests
    drawText('التصوير الطبي:', canvas.width - padding, y, 13, 'bold', colors.header);
    y += 28;
    
    reportData.tests.imaging.forEach((test, index) => {
        const bgColor = index % 2 === 0 ? '#ffffff' : colors.lightBg;
        drawRect(padding, y - 15, tableWidth, 22, bgColor, colors.border);
        drawText(`• ${test}`, canvas.width - padding - 20, y, 11, 'normal', colors.text);
        y += 22;
    });
    
    y += 20;
    
    // Footer
    drawRect(0, canvas.height - 60, canvas.width, 60, colors.header);
    drawText('تم إنشاء هذا التقرير بناءً على الأعراض المدخلة. يرجى مراجعة الطبيب لإجراء الفحص السريري اللازم.', canvas.width - padding, canvas.height - 35, 11, 'normal', '#e0f2fe');
    drawText(`التاريخ: ${new Date().toLocaleDateString('ar-EG')}`, canvas.width - padding, canvas.height - 15, 10, 'normal', '#e0f2fe');
    
    // Download the image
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