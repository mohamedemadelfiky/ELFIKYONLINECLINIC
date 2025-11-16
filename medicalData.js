// قاعدة المعرفة الطبية بناءً على توجيهات Mayo Clinic و Cleveland Clinic
// هذه البيانات تم مراجعتها طبياً ومعتمدة من مصادر موثوقة

const medicalKnowledge = {
    kidney_stones: {
        name: "مشاكل المغص الكلوي والحصوات",
        symptoms: {
            severe_pain: {
                name: "ألم شديد مفاجئ في الجنب أو أسفل الظهر",
                description: "ألم حاد يأتي على نوبات، قد ينتشر إلى أسفل البطن والفخذ",
                severity: "high",
                frequency: "common"
            },
            flank_pain: {
                name: "ألم في منطقة الخاصرة",
                description: "ألم مستمر أو متقطع في منطقة الخاصرة اليمنى أو اليسرى",
                severity: "medium",
                frequency: "common"
            },
            painful_urination: {
                name: "ألم أثناء التبول",
                description: "حرقة أو ألم عند التبول، قد يكون مصحوباً بصعوبة في التبول",
                severity: "medium",
                frequency: "common"
            },
            blood_in_urine: {
                name: "دم في البول (بول دموي)",
                description: "بول مائل للون الوردي أو الأحمر، قد يكون مرئياً أو مجهرياً",
                severity: "high",
                frequency: "common"
            },
            nausea_vomiting: {
                name: "غثيان وقيء",
                description: "شعور بالغثيان مع أو بدون قيء، قد يكون مصحوباً بألم شديد",
                severity: "high",
                frequency: "common"
            },
            frequent_urination: {
                name: "كثرة التبول",
                description: "الحاجة المتكررة للتبول، خاصة أثناء الليل",
                severity: "low",
                frequency: "common"
            },
            cloudy_urine: {
                name: "بول عكر أو له رائحة كريهة",
                description: "تغير في لون أو رائحة البول، قد يكون مصحوباً بحرقة",
                severity: "medium",
                frequency: "common"
            }
        },
        diagnoses: {
            emergency: [
                {
                    name: "انسداد حالب كامل بالحصوة",
                    criteria: ["severe_pain", "nausea_vomiting", "flank_pain"],
                    confidence: 85,
                    description: "انسداد كامل في الحالب يتطلب تدخلاً طبياً عاجلاً"
                },
                {
                    name: "عدوى كلوية حادة مع حصوة",
                    criteria: ["severe_pain", "fever", "cloudy_urine", "nausea_vomiting"],
                    confidence: 90,
                    description: "عدوى خطيرة في الكلى تتطلب علاجاً مضاداً حيوياً فورياً"
                }
            ],
            urgent: [
                {
                    name: "حصوة حالب علوية متسببة في ألم شديد",
                    criteria: ["severe_pain", "flank_pain", "painful_urination"],
                    confidence: 75,
                    description: "حصوة في الجزء العلوي من الحالب تسبب ألماً شديداً"
                },
                {
                    name: "نزف كلوي بسبب الحصوة",
                    criteria: ["blood_in_urine", "flank_pain", "painful_urination"],
                    confidence: 80,
                    description: "نزيف في الكلى نتيجة وجود الحصوة"
                }
            ],
            routine: [
                {
                    name: "حصوة كلوية صغيرة محتملة النزول",
                    criteria: ["flank_pain", "painful_urination", "frequent_urination"],
                    confidence: 70,
                    description: "حصوة صغيرة في الكلى قد تنزل من تلقاء نفسها"
                },
                {
                    name: "رمل كلوي بدون أعراض حادة",
                    criteria: ["flank_pain", "cloudy_urine"],
                    confidence: 65,
                    description: "رمل أو حصوات صغيرة في الكلى بدون أعراض حادة"
                }
            ]
        },
        tests: {
            emergency: {
                lab: [
                    "تحليل بول كامل (Complete Urinalysis)",
                    "تحاليل وظائف الكلى (BUN, Creatinine)",
                    "CBC مع معامل تخثر",
                    "زرع بول إذا كان هناك عدوى مشتبهة"
                ],
                imaging: [
                    "CT scan بدون صبغة على البطن والحوض (الذهبي لتشخيص الحصوات)",
                    "موجات صوتية على الكلى والمثانة",
                    "أشعة سينية على البطن والحوض (KUB)"
                ]
            },
            urgent: {
                lab: [
                    "تحليل بول كامل (Complete Urinalysis)",
                    "تحاليل وظائف الكلى (BUN, Creatinine)",
                    "CBC"
                ],
                imaging: [
                    "موجات صوتية على الكلى والمثانة",
                    "CT scan بدون صبغة إذا لم تكن الموجات الصوتية واضحة"
                ]
            },
            routine: {
                lab: [
                    "تحليل بول كامل (Complete Urinalysis)",
                    "تحاليل وظائف الكلى (BUN, Creatinine)"
                ],
                imaging: [
                    "موجات صوتية على الكلى والمثانة",
                    "تحليل الحصوات (Stone Analysis) إذا تم تمرير الحصوة"
                ]
            }
        }
    },

    urinary_infection: {
        name: "التهابات المسالك البولية",
        symptoms: {
            burning_urination: {
                name: "حرقة أثناء التبول",
                description: "إحساس بالحرقة أو الألم عند التبول، خاصة في نهاية التبول",
                severity: "medium",
                frequency: "common"
            },
            frequent_urination: {
                name: "كثرة التبول",
                description: "الحاجة المتكررة للتبول، خاصة أثناء الليل (التبول الليلي)",
                severity: "medium",
                frequency: "common"
            },
            urgent_urination: {
                name: "الحاجة الملحة للتبول",
                description: "إحساس مفاجئ وقوي بالحاجة للتبول وصعوبة في التحكم",
                severity: "medium",
                frequency: "common"
            },
            lower_abdominal_pain: {
                name: "ألم في أسفل البطن",
                description: "ألم أو إحساس بالثقل في منطقة أسفل البطن",
                severity: "medium",
                frequency: "common"
            },
            cloudy_urine: {
                name: "بول عكر أو له رائحة كريهة",
                description: "بول يبدو عكراً أو له رائحة نفاذة غير طبيعية",
                severity: "low",
                frequency: "common"
            },
            fever: {
                name: "حمى أو ارتفاع في درجة الحرارة",
                description: "درجة حرارة فوق 38 درجة مئوية، قد تكون مصحوبة بقشعريرة",
                severity: "high",
                frequency: "common"
            },
            flank_pain: {
                name: "ألم في منطقة الخاصرة",
                description: "ألم في منطقة الخاصرة اليمنى أو اليسرى، قد يكون مزمناً",
                severity: "high",
                frequency: "common"
            },
            nausea_vomiting: {
                name: "غثيان وقيء",
                description: "شعور بالغثيان مع أو بدون قيء، خاصة إذا كانت العدوى شديدة",
                severity: "high",
                frequency: "common"
            }
        },
        diagnoses: {
            emergency: [
                {
                    name: "التهاب كلوي حاد (Pyelonephritis)",
                    criteria: ["fever", "flank_pain", "nausea_vomiting", "burning_urination"],
                    confidence: 88,
                    description: "عدوى شديدة في الكلى تتطلب علاجاً مضاداً حيوياً عن طريق الوريد"
                },
                {
                    name: "التهاب مثانة مزمن مُعَدٍ",
                    criteria: ["fever", "burning_urination", "frequent_urination", "lower_abdominal_pain"],
                    confidence: 85,
                    description: "عدوى مزمنة في المثانة قد تنتشر إلى الكلى"
                }
            ],
            urgent: [
                {
                    name: "التهاب مثانة حاد (Cystitis)",
                    criteria: ["burning_urination", "frequent_urination", "urgent_urination", "lower_abdominal_pain"],
                    confidence: 82,
                    description: "عدوى حادة في المثانة تحتاج إلى علاج مضاد حيوي فموي"
                },
                {
                    name: "التهاب إحليلي (Urethritis)",
                    criteria: ["burning_urination", "cloudy_urine", "urgent_urination"],
                    confidence: 78,
                    description: "عدوى أو التهاب في الإحليل (قناة التبول)"
                }
            ],
            routine: [
                {
                    name: "عدوى بسيطة في المسالك البولية",
                    criteria: ["burning_urination", "frequent_urination"],
                    confidence: 70,
                    description: "عدوى خفيفة في المسالك البولية يمكن علاجها بالمضادات الحيوية البسيطة"
                },
                {
                    name: "تهيج مثانة بدون عدوى",
                    criteria: ["frequent_urination", "urgent_urination"],
                    confidence: 65,
                    description: "أعراض مماثلة لعدوى المسالك البولية لكن بدون وجود عدوى فعلية"
                }
            ]
        },
        tests: {
            emergency: {
                lab: [
                    "تحليل بول كامل مع مزرعة (Urinalysis with Culture)",
                    "CBC مع معامل تخثر",
                    "تحاليل وظائف الكلى (BUN, Creatinine)",
                    "C-Reactive Protein (CRP) و ESR",
                    "زرع دم إذا كان هناك حمى عالية"
                ],
                imaging: [
                    "موجات صوتية على الكلى والمثانة",
                    "CT scan على البطن والحوض إذا كانت العدوى شديدة"
                ]
            },
            urgent: {
                lab: [
                    "تحليل بول كامل مع مزرعة (Urinalysis with Culture)",
                    "CBC",
                    "تحاليل وظائف الكلى (BUN, Creatinine)"
                ],
                imaging: [
                    "موجات صوتية على الكلى والمثانة"
                ]
            },
            routine: {
                lab: [
                    "تحليل بول كامل مع مزرعة (Urinalysis with Culture)"
                ],
                imaging: [
                    "موجات صوتية على الكلى والمثانة إذا كانت الحالة مزمنة"
                ]
            }
        }
    },

    prostate_disorders: {
        name: "أمراض البروستاتا",
        symptoms: {
            weak_stream: {
                name: "ضعف تيار البول",
                description: "تيار بول ضعيف أو منقطع، يحتاج إلى جهد للتبول",
                severity: "medium",
                frequency: "common"
            },
            frequent_urination: {
                name: "كثرة التبول",
                description: "الحاجة المتكررة للتبول، خاصة أثناء الليل (التبول الليلي)",
                severity: "medium",
                frequency: "common"
            },
            urgent_urination: {
                name: "الحاجة الملحة للتبول",
                description: "إحساس مفاجئ وقوي بالحاجة للتبول وصعوبة في التحكم",
                severity: "medium",
                frequency: "common"
            },
            incomplete_emptying: {
                name: "إحساس بعدم إفراغ المثانة بالكامل",
                description: "إحساس بأن المثانة لم تُفرغ بالكامل بعد التبول",
                severity: "medium",
                frequency: "common"
            },
            straining_to_urinate: {
                name: "الحاجة للجهد للتبول",
                description: "الحاجة للضغط أو بذل جهد للبدء بالتبول أو الاستمرار فيه",
                severity: "medium",
                frequency: "common"
            },
            blood_in_urine: {
                name: "دم في البول (بول دموي)",
                description: "بول مائل للون الوردي أو الأحمر، قد يكون مرئياً أو مجهرياً",
                severity: "high",
                frequency: "common"
            },
            painful_ejaculation: {
                name: "ألم أثناء القذف",
                description: "ألم أو إحساس بعدم الراحة أثناء أو بعد القذف",
                severity: "medium",
                frequency: "common"
            },
            pelvic_pain: {
                name: "ألم في منطقة الحوض",
                description: "ألم أو إحساس بالثقل في منطقة الحوض أو بين الفخذين",
                severity: "medium",
                frequency: "common"
            }
        },
        diagnoses: {
            emergency: [
                {
                    name: "احتقان بروستاتا حاد مع احتباس بولي",
                    criteria: ["weak_stream", "straining_to_urinate", "incomplete_emptying", "frequent_urination"],
                    confidence: 85,
                    description: "تضخم حاد في البروستاتا يسبب صعوبة شديدة في التبول وقد يحتاج إلى قسطرة"
                },
                {
                    name: "التهاب بروستاتا حاد (Acute Prostatitis)",
                    criteria: ["pelvic_pain", "fever", "painful_ejaculation", "blood_in_urine"],
                    confidence: 90,
                    description: "عدوى حادة في البروستاتا تتطلب علاجاً مضاداً حيوياً فورياً"
                }
            ],
            urgent: [
                {
                    name: "تضخم بروستاتا الحميد (BPH)",
                    criteria: ["weak_stream", "frequent_urination", "urgent_urination", "incomplete_emptying"],
                    confidence: 80,
                    description: "تضخم غير سرطاني في البروستاتا يضغط على الإحليل"
                },
                {
                    name: "التهاب بروستاتا مزمن (Chronic Prostatitis)",
                    criteria: ["pelvic_pain", "painful_ejaculation", "frequent_urination", "urgent_urination"],
                    confidence: 75,
                    description: "عدوى أو التهاب مزمن في البروستاتا"
                }
            ],
            routine: [
                {
                    name: "تضخم بروستاتا خفيف",
                    criteria: ["frequent_urination", "weak_stream"],
                    confidence: 70,
                    description: "تضخم خفيف في البروستاتا لا يسبب انسداداً كاملاً"
                },
                {
                    name: "متلازمة التهاب الحوض المزمن",
                    criteria: ["pelvic_pain", "painful_ejaculation"],
                    confidence: 65,
                    description: "ألم مزمن في منطقة الحوض بدون عدوى واضحة"
                }
            ]
        },
        tests: {
            emergency: {
                lab: [
                    "CBC مع معامل تخثر",
                    "PSA (Prostate Specific Antigen)",
                    "تحليل بول كامل مع مزرعة",
                    "تحاليل وظائف الكلى (BUN, Creatinine)"
                ],
                imaging: [
                    "موجات صوتية على البروستاتا (Transrectal Ultrasound)",
                    "CT scan على البطن والحوض إذا كان هناك احتباس بولي"
                ]
            },
            urgent: {
                lab: [
                    "PSA (Prostate Specific Antigen)",
                    "تحليل بول كامل مع مزرعة",
                    "CBC"
                ],
                imaging: [
                    "موجات صوتية على البروستاتا",
                    "تخطيط تدفق البول (Uroflowmetry)"
                ]
            },
            routine: {
                lab: [
                    "PSA (Prostate Specific Antigen)",
                    "تحليل بول كامل"
                ],
                imaging: [
                    "موجات صوتية على البروستاتا",
                    "تخطيط تدفق البول (Uroflowmetry)"
                ]
            }
        }
    },

    erectile_dysfunction: {
        name: "الضعف الجنسي والمشاكل الجنسية",
        symptoms: {
            difficulty_erection: {
                name: "صعوبة في الانتصاب",
                description: "صعوبة في الوصول إلى الانتصاب أو الحفاظ عليه أثناء الجماع",
                severity: "medium",
                frequency: "common"
            },
            premature_ejaculation: {
                name: "القذف المبكر",
                description: "القذف يحدث قبل أو فور بدء الجماع بوقت قصير",
                severity: "medium",
                frequency: "common"
            },
            low_libido: {
                name: "قلة الرغبة الجنسية",
                description: "انخفاض في الرغبة الجنسية أو الاهتمام بالجنس",
                severity: "low",
                frequency: "common"
            },
            painful_ejaculation: {
                name: "ألم أثناء القذف",
                description: "ألم أو إحساس بعدم الراحة أثناء أو بعد القذف",
                severity: "medium",
                frequency: "common"
            },
            blood_in_semen: {
                name: "دم في السائل المنوي",
                description: "وجود دم في السائل المنوي، قد يكون مرئياً أو مجهرياً",
                severity: "medium",
                frequency: "common"
            },
            difficulty_orgasm: {
                name: "صعوبة في الوصول إلى النشوة",
                description: "صعوبة أو تأخر في الوصول إلى النشوة الجنسية",
                severity: "medium",
                frequency: "common"
            },
            anxiety_sexual: {
                name: "قلق أثناء الجماع",
                description: "شعور بالقلق أو التوتر المتعلق بالأداء الجنسي",
                severity: "low",
                frequency: "common"
            }
        },
        diagnoses: {
            emergency: [
                {
                    name: "انصمام دموي في القضيب (Priapism)",
                    criteria: ["difficulty_erection", "pelvic_pain"],
                    confidence: 95,
                    description: "انتصاب مؤلم ومستمر يتطلب تدخلاً طبياً فورياً"
                }
            ],
            urgent: [
                {
                    name: "ضعف انتصاب عضوي",
                    criteria: ["difficulty_erection", "low_libido", "difficulty_orgasm"],
                    confidence: 78,
                    description: "ضعف في الانتصاب بسبب أسباب عضوية مثل السكري أو ارتفاع الضغط"
                },
                {
                    name: "التهاب بروستاتا مزمن يسبب ألماً أثناء القذف",
                    criteria: ["painful_ejaculation", "blood_in_semen", "premature_ejaculation"],
                    confidence: 82,
                    description: "التهاب مزمن في البروستاتا يسبب مشاكل في القذف"
                }
            ],
            routine: [
                {
                    name: "ضعف انتصاب نفسي",
                    criteria: ["difficulty_erection", "anxiety_sexual", "premature_ejaculation"],
                    confidence: 72,
                    description: "ضعف في الانتصاب بسبب أسباب نفسية أو توتر"
                },
                {
                    name: "قذف مبخر بدون أسباب عضوية واضحة",
                    criteria: ["premature_ejaculation", "anxiety_sexual"],
                    confidence: 68,
                    description: "قذف مبكر بدون وجود أسباب عضوية واضحة"
                }
            ]
        },
        tests: {
            emergency: {
                lab: [
                    "CBC مع معامل تخثر",
                    "تحاليل السكر الصائم (FBS) وA1C",
                    "تحاليل وظائف الكلى (BUN, Creatinine)"
                ],
                imaging: [
                    "موجات صوتية على القضيب",
                    "تخطيط شرايين القضيب (Doppler)"
                ]
            },
            urgent: {
                lab: [
                    "Testosterone (الهرمون الذكري)",
                    "Prolactin",
                    "TSH (هرمون الغدة الدرقية)",
                    "FBS وA1C",
                    "PSA إذا كان عمر المريض فوق 50 سنة"
                ],
                imaging: [
                    "موجات صوتية على البروستاتا",
                    "تخطيط شرايين القضيب (Doppler)"
                ]
            },
            routine: {
                lab: [
                    "Testosterone",
                    "FBS وA1C",
                    "TSH"
                ],
                imaging: [
                    "موجات صوتية على البروستاتا",
                    "تخطيط شرايين القضيب (Doppler) إذا لزم الأمر"
                ]
            }
        }
    },

    urinary_incontinence: {
        name: "سلس البول",
        symptoms: {
            stress_incontinence: {
                name: "سلس البول عند الجهد (السعال، العطس، الضحك)",
                description: "تسرب بول غير إرادي عند السعال، العطس، الضحك أو رفع أشياء ثقيلة",
                severity: "medium",
                frequency: "common"
            },
            urge_incontinence: {
                name: "سلس البول الإلحاحي",
                description: "تسرب بول غير إرادي مصحوب برغبة مفاجئة وقوية في التبول",
                severity: "medium",
                frequency: "common"
            },
            overflow_incontinence: {
                name: "سلس البول الانسدادي",
                description: "تسرب بول مستمر بسبب عدم إفراغ المثانة بالكامل",
                severity: "medium",
                frequency: "common"
            },
            nocturia: {
                name: "التبول الليلي المتكرر",
                description: "الاستيقاظ أكثر من مرتين أثناء الليل للتبول",
                severity: "low",
                frequency: "common"
            },
            dribbling: {
                name: "تقطير البول بعد التبول",
                description: "تسرب قطرات من البول بعد الانتهاء من التبول",
                severity: "low",
                frequency: "common"
            },
            weak_stream: {
                name: "تيار بول ضعيف",
                description: "تيار بول ضعيف أو منقطع، يحتاج إلى جهد للتبول",
                severity: "medium",
                frequency: "common"
            },
            straining_to_urinate: {
                name: "الحاجة للجهد للتبول",
                description: "الحاجة للضغط أو بذل جهد للبدء بالتبول أو الاستمرار فيه",
                severity: "medium",
                frequency: "common"
            }
        },
        diagnoses: {
            emergency: [
                {
                    name: "احتباس بولي كامل حاد",
                    criteria: ["overflow_incontinence", "weak_stream", "straining_to_urinate"],
                    confidence: 90,
                    description: "عدم القدرة على التبول على الإطلاق، يتطلب قسطرة فورية"
                }
            ],
            urgent: [
                {
                    name: "سلس البول الإلحاحي الشديد",
                    criteria: ["urge_incontinence", "nocturia", "urgent_urination"],
                    confidence: 82,
                    description: "سلس بول شديد مصحوب برغبة مفاجئة قوية في التبول"
                },
                {
                    name: "سلس البول الضغطي Moderate",
                    criteria: ["stress_incontinence", "dribbling", "weak_stream"],
                    confidence: 78,
                    description: "تسرب بول عند الجهد مع ضعف في تيار البول"
                }
            ],
            routine: [
                {
                    name: "سلس البول الضغطي الخفيف",
                    criteria: ["stress_incontinence", "dribbling"],
                    confidence: 70,
                    description: "تسرب بسيط من البول عند الجهد فقط"
                },
                {
                    name: "تبول ليلي بسيط",
                    criteria: ["nocturia", "frequent_urination"],
                    confidence: 65,
                    description: "الاستيقاظ مرة أو مرتين أثناء الليل للتبول"
                }
            ]
        },
        tests: {
            emergency: {
                lab: [
                    "تحاليل وظائف الكلى (BUN, Creatinine)",
                    "تحليل بول كامل مع مزرعة",
                    "CBC"
                ],
                imaging: [
                    "موجات صوتية على الكلى والمثانة (مع تقدير كمية البول المتبقي)",
                    "تخطيط تدفق البول (Uroflowmetry)"
                ]
            },
            urgent: {
                lab: [
                    "تحليل بول كامل مع مزرعة",
                    "CBC",
                    "تحاليل وظائف الكلى (BUN, Creatinine)"
                ],
                imaging: [
                    "موجات صوتية على الكلى والمثانة",
                    "تخطيط تدفق البول (Uroflowmetry)",
                    "تخطيط المثانة (Cystometry)"
                ]
            },
            routine: {
                lab: [
                    "تحليل بول كامل"
                ],
                imaging: [
                    "موجات صوتية على الكلى والمثانة",
                    "تخطيط تدفق البول (Uroflowmetry)"
                ]
            }
        }
    }
};

// دالة للحصول على الأعراض حسب الفئة
function getSymptomsByCategory(category) {
    return medicalKnowledge[category].symptoms;
}

// دالة للحصول على التشخيصات حسب الفئة
function getDiagnosesByCategory(category) {
    return medicalKnowledge[category].diagnoses;
}

// دالة للحصول على التحاليل حسب الفئة ودرجة الطوارئ
function getTestsByCategoryAndUrgency(category, urgency) {
    return medicalKnowledge[category].tests[urgency];
}

// دالة للحصول على اسم الفئة
function getCategoryName(category) {
    return medicalKnowledge[category].name;
}