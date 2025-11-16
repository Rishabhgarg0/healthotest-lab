const HT = {
    // --- 1. Service Data ---
    ALL_SERVICES: [
        { 
            name: "Complete Blood Count (CBC)",
            desc: "Measures blood cell components.", 
            price: 400 
        },
        { 
            name: "Lipid Profile",
            desc: "Measures cholesterol and triglycerides.", 
            price: 650 
        },
        { 
            name: "Liver Function Test (LFT)",
            desc: "Checks liver health and enzyme levels.", 
            price: 750 
        },
        { 
            name: "Kidney Function Test (KFT)",
            desc: "Assesses kidney function and electrolytes.", 
            price: 600 
        },
        { 
            name: "Thyroid Profile (T3, T4, TSH)",
            desc: "Checks thyroid hormone levels.", 
            price: 800 
        },
        { 
            name: "HbA1c",
            desc: "Average blood sugar levels over 3 months.", 
            price: 550 
        },
        { 
            name: "Vitamin D 25-Hydroxy",
            desc: "Measures Vitamin D levels.", 
            price: 1200 
        },
        { 
            name: "Complete Urine Examination (CUE)",
            desc: "Analyzes physical and chemical properties of urine.", 
            price: 200 
        },
        { 
            name: "Iron Studies",
            desc: "Includes Serum Iron, TIBC, and Ferritin.", 
            price: 900 
        },
        { 
            name: "C-Reactive Protein (CRP)",
            desc: "Marker for inflammation or infection.", 
            price: 400 
        },
        { 
            name: "Blood Sugar Fasting (BSF)",
            desc: "Checks glucose level after fasting.", 
            price: 150 
        },
        { 
            name: "Blood Sugar Post Prandial (BSPP)",
            desc: "Checks glucose level 2 hours after a meal.", 
            price: 180 
        },
        { 
            name: "Comprehensive Health Checkup (Basic)",
            desc: "Includes CBC, BSF, LFT, KFT.", 
            price: 1800 
        },
        { 
            name: "Full Body Checkup (Advanced)",
            desc: "Includes Thyroid, Vitamins, CBC, LFT, KFT, and more.", 
            price: 3500 
        },
        { 
            name: "Dengue NS1 Antigen",
            desc: "Early detection of Dengue virus.", 
            price: 850 
        },
        { 
            name: "Chikungunya IgM",
            desc: "Detection of Chikungunya infection.", 
            price: 900 
        },
        { 
            name: "Widal Test",
            desc: "Diagnosis for Typhoid fever.", 
            price: 300 
        },
        { 
            name: "Electrolytes (Sodium, Potassium, Chloride)",
            desc: "Measures essential body salts.", 
            price: 500 
        },
        { 
            name: "Uric Acid",
            desc: "Measures uric acid levels.", 
            price: 350 
        },
        { 
            name: "Prostate Specific Antigen (PSA) Total",
            desc: "Screening test for prostate health.", 
            price: 950 
        },
        { 
            name: "Hepatitis B Surface Antigen (HBsAg)",
            desc: "Screening for Hepatitis B infection.", 
            price: 600 
        },
        { 
            name: "Hepatitis C Virus (HCV) Antibody",
            desc: "Screening for Hepatitis C infection.", 
            price: 700 
        },
        { 
            name: "Rheumatoid Factor (RF)",
            desc: "Screening for rheumatoid arthritis.", 
            price: 450 
        },
        { 
            name: "Vitamin B12",
            desc: "Measures Vitamin B12 levels.", 
            price: 1000 
        },
        { 
            name: "Calcium",
            desc: "Measures blood calcium levels.", 
            price: 250 
        },
        { 
            name: "Creatinine",
            desc: "Measures kidney waste product level.", 
            price: 200 
        },
        { 
            name: "Total Protein / Albumin / Globulin",
            desc: "Measures blood protein components.", 
            price: 300 
        },
        { 
            name: "ESR (Erythrocyte Sedimentation Rate)",
            desc: "Measures inflammation.", 
            price: 100 
        },
        { 
            name: "Microalbuminuria",
            desc: "Checks for early kidney damage.", 
            price: 400 
        },
        { 
            name: "Ferritin",
            desc: "Measures stored iron levels.", 
            price: 600 
        },
        { 
            name: "Glucose Tolerance Test (GTT)",
            desc: "Diagnoses gestational diabetes.", 
            price: 750 
        },
        { 
            name: "Syphilis (VDRL/RPR)",
            desc: "Screening for Syphilis.", 
            price: 450 
        },
        { 
            name: "HIV 1 & 2 Antibody",
            desc: "Screening for HIV infection.", 
            price: 650 
        },
        { 
            name: "Fasting Lipid Profile + BSF",
            desc: "Combo package for heart and diabetes screening.", 
            price: 750 
        },
        { 
            name: "Master Health Checkup (Premium)",
            desc: "Extensive panel including vitamins, hormones, and all organ function tests.", 
            price: 5500 
        }
        // Add more tests here
    ],

    // --- 2. Pagination Logic ---
    // Total number of pages to display, based on TOTAL_PAGES in services-1.html
    ITEMS_PER_PAGE: 3,

    paginate: function(data, currentPage, maxPages) {
        // Simple logic for the limited list (based on TOTAL_PAGES = 12 items)
        const totalItems = data.length;
        const startIndex = (currentPage - 1) * HT.ITEMS_PER_PAGE;
        const endIndex = startIndex + HT.ITEMS_PER_PAGE;
        
        // Ensure the current page doesn't exceed the defined max pages limit
        if (currentPage > maxPages) {
            currentPage = 1;
        }

        const pageItems = data.slice(startIndex, endIndex);
        return { pageItems, totalItems };
    },

    getPageParam: function() {
        const params = new URLSearchParams(location.search);
        // Default to page 1 if no valid parameter is found
        const page = parseInt(params.get('page')) || 1;
        return page;
    },

    // --- 3. Search Logic ---
    filterServices: function(query) {
        if (!query) {
            return HT.ALL_SERVICES;
        }
        const lowerCaseQuery = query.toLowerCase();
        return HT.ALL_SERVICES.filter(service => 
            service.name.toLowerCase().includes(lowerCaseQuery) ||
            service.desc.toLowerCase().includes(lowerCaseQuery) ||
            String(service.price).includes(lowerCaseQuery)
        );
    },

    // --- 4. Rendering Logic ---
    renderServicesTable: function(tbodyElement, services) {
        tbodyElement.innerHTML = ''; // Clear previous results

        if (services.length === 0) {
            tbodyElement.innerHTML = `<tr><td colspan="3" style="text-align: center; color: #666; padding: 30px;">No tests found matching your search.</td></tr>`;
            return;
        }

        services.forEach(service => {
            const row = document.createElement('tr');
            
            // Encode name and price for URL (for the booking form)
            const encodedName = encodeURIComponent(service.name);
            const encodedPrice = encodeURIComponent(service.price);
            
            // Build the link to the booking form
            const bookingLink = `form.html?test=${encodedName}&price=${encodedPrice}`;
            
            // Test Name Column
            row.innerHTML += `
                <td class="test-name">
                    <a href="${bookingLink}">${service.name}</a>
                </td>
            `;

            // Description Column
            row.innerHTML += `
                <td>
                    ${service.desc}
                </td>
            `;

            // Price Column
            row.innerHTML += `
                <td style="font-weight: 700;">
                    ₹ ${service.price}
                </td>
            `;

            tbodyElement.appendChild(row);
        });
    }
};

// Expose HT to the global scope if this file is loaded first
if (typeof window !== 'undefined') {
    window.HT = HT;
}