import { PrintUtils } from '../shared/utils.js';
import { ID_BACKGROUND_TEMPLATES } from '../templates/id-backgrounds/manifest.js';

export const SchoolIdTab = {
    id: 'school-id-card',
    label: '3. ID Card (School/College/Company)',

    orientation: 'horizontal',
    frontBgUrl: null,
    backBgUrl: null,
    selectedTemplateId: null,

    photoUrl: null,
    photoCutoutUrl: null,
    useCutout: false,
    orgName: 'ST. XAVIER PUBLIC SCHOOL',
    orgSub: 'Affiliated to CBSE • Sector 63, Noida',
    cardTitle: 'STUDENT IDENTITY CARD',
    personName: 'AARAV SHARMA',
    personRole: 'Class: X - A  |  Roll No: 24',
    idNumber: 'ID: SXPS-2026-084',
    dobBlood: 'DOB: 14-08-2010  |  Blood: B+',
    phoneAddress: 'Mob: +91 98765 43210 | Noida, UP',
    backInstructions: '1. This card is the property of the institution.\n2. Carrying this card inside campus is mandatory.\n3. If found, please return to the office address.',
    accentColor: '#1d4ed8',
    textColor: '#0f172a',
    copiesCount: 1,
    cutMarksOn: true,

    fontFamily: "'Segoe UI', sans-serif",
    fontScale: 100,
    isBold: false,
    isItalic: false,
    isUnderline: false,
    isUppercase: false,

    styles: `
        [data-tab="school-id-card"] .tpl-grid {
            display: grid; grid-template-columns: repeat(2, 1fr); gap: 7px;
            max-height: 215px; overflow-y: auto; padding-right: 3px;
        }
        [data-tab="school-id-card"] .tpl-thumb {
            border: 2px solid #334155; border-radius: 6px; overflow: hidden;
            cursor: pointer; background: #0f172a; transition: 0.15s; position: relative;
        }
        [data-tab="school-id-card"] .tpl-thumb:hover { border-color: #38bdf8; }
        [data-tab="school-id-card"] .tpl-thumb.active { border-color: #10b981; box-shadow: 0 0 0 2px #10b981; }
        [data-tab="school-id-card"] .tpl-thumb img { width: 100%; height: 48px; object-fit: cover; display: block; }
        [data-tab="school-id-card"] .tpl-thumb.vert-thumb img { height: 64px; object-fit: contain; background: #1e293b; }
        [data-tab="school-id-card"] .tpl-thumb span {
            display: block; font-size: 0.66rem; color: #cbd5e1; padding: 3px 4px;
            white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: center;
        }

        [data-tab="school-id-card"] .fmt-bar {
            display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; margin-top: 7px;
        }
        [data-tab="school-id-card"] .fmt-btn {
            background: #0f172a; border: 1px solid #475569; color: #cbd5e1;
            padding: 6px 0; border-radius: 5px; font-size: 0.82rem; cursor: pointer;
        }
        [data-tab="school-id-card"] .fmt-btn.active {
            background: #0ea5e9; border-color: #38bdf8; color: white; font-weight: 800;
        }

        [data-tab="school-id-card"] .id-sheet-grid {
            display: flex; flex-direction: column; gap: 6mm; align-items: center;
        }
        [data-tab="school-id-card"] .id-pair-row {
            display: flex; gap: 8mm; justify-content: center; align-items: center;
        }
        [data-tab="school-id-card"] .cr80-card {
            position: relative; background: white; overflow: hidden;
            box-shadow: 0 2px 8px rgba(0,0,0,0.12); border: 1px solid #cbd5e1;
            background-size: 100% 100%; background-position: center;
        }
        [data-tab="school-id-card"] .cr80-card.horiz { width: 85.6mm; height: 54mm; }
        [data-tab="school-id-card"] .cr80-card.vert { width: 54mm; height: 85.6mm; }
        [data-tab="school-id-card"] .cr80-card.cut-marks { outline: 1.2px dashed #334155; outline-offset: 2px; }

        [data-tab="school-id-card"] .h-header { padding: 2.2mm 3mm; color: white; text-align: center; }
        [data-tab="school-id-card"] .h-badge {
            font-weight: 800; text-align: center; padding: 1.5px 0;
            background: rgba(15, 23, 42, 0.08); letter-spacing: 0.5px;
        }
        [data-tab="school-id-card"] .h-body {
            display: flex; gap: 2.8mm; padding: 2.2mm 3mm; align-items: center;
        }
        [data-tab="school-id-card"] .h-photo {
            width: 21mm; height: 26mm; border: 1.5px solid #1e293b; border-radius: 2px;
            object-fit: cover; background: #f1f5f9; flex-shrink: 0;
        }
        [data-tab="school-id-card"] .h-details { line-height: 1.38; flex: 1; }

        [data-tab="school-id-card"] .v-header { padding: 2.5mm 2mm; color: white; text-align: center; }
        [data-tab="school-id-card"] .v-body {
            display: flex; flex-direction: column; align-items: center; padding: 2mm 2.5mm; text-align: center;
        }
        [data-tab="school-id-card"] .v-photo {
            width: 22mm; height: 26mm; border: 1.5px solid #1e293b; border-radius: 3px;
            object-fit: cover; background: #f1f5f9; margin-bottom: 1.8mm;
        }
        [data-tab="school-id-card"] .v-details { line-height: 1.35; width: 100%; }

        [data-tab="school-id-card"] .back-body {
            padding: 3.5mm; line-height: 1.45; display: flex;
            flex-direction: column; justify-content: space-between; height: 100%;
        }
    `,

    template() {
        return `
        <style>${this.styles}</style>
        <div class="app-shell-3col" data-tab="school-id-card">

            <aside class="left-panel">
                <div class="panel-scroll">
                    <div class="panel-box">
                        <div class="panel-title">
                            <span>1. ID Card Templates (20 Designs)</span>
                            <span style="color:#38bdf8;font-size:0.68rem;">10 H • 10 V</span>
                        </div>
                        <div class="mode-pills" style="margin-bottom:7px;">
                            <button class="mode-btn active" id="sidOrientHoriz">💳 Horizontal (10)</button>
                            <button class="mode-btn" id="sidOrientVert">🪪 Vertical (10)</button>
                        </div>
                        <input type="text" class="dark-input" id="sidTplSearch" placeholder="🔍 Search School, College, Company..." style="margin-bottom:7px;">
                        <div class="tpl-grid" id="sidTemplateGrid"></div>
                    </div>

                    <div class="panel-box">
                        <div class="panel-title">2. Manual Background Upload</div>
                        <div class="btn-row" style="margin-bottom:7px;">
                            <label class="btn btn-primary" style="font-size:0.76rem;padding:7px;">
                                🖼️ Front BG
                                <input type="file" id="sidManualFrontInput" accept="application/pdf,image/*" hidden>
                            </label>
                            <label class="btn btn-dark" style="font-size:0.76rem;padding:7px;">
                                🖼️ Back BG
                                <input type="file" id="sidManualBackInput" accept="application/pdf,image/*" hidden>
                            </label>
                        </div>
                        <button class="btn btn-dark" id="sidClearBgBtn" style="font-size:0.74rem;padding:5px;">
                            ↺ Reset to Clean White Card
                        </button>
                    </div>

                    <div class="panel-box">
                        <div class="panel-title">3. Sheet Copies & Cut Marks</div>
                        <div class="slider-block">
                            <div class="slider-head"><span>Cards on A4 Sheet</span><span id="sidCopiesVal">1</span></div>
                            <input type="range" id="sidCopiesSlider" min="1" max="5" value="1">
                        </div>
                        <button class="btn btn-dark active" id="sidCutBtn" style="margin-top:7px;font-size:0.76rem;padding:6px;">
                            ✂️ Cut Marks: ON
                        </button>
                    </div>
                </div>
            </aside>

            <section class="attached-studio-panel">
                <div class="panel-scroll">
                    <div class="panel-box">
                        <div class="panel-title">4. Candidate Photo (AI Ready)</div>
                        <div class="btn-row">
                            <label class="btn btn-primary" style="font-size:0.76rem;">
                                📸 Crop Photo
                                <input type="file" id="sidPhotoInput" accept="application/pdf,image/*" hidden>
                            </label>
                            <button class="btn btn-ai" id="sidAiCutoutBtn" style="font-size:0.76rem;">
                                🪄 AI Remove BG
                            </button>
                        </div>
                    </div>

                    <div class="panel-box">
                        <div class="panel-title">5. Font Style, Size & Formatting</div>
                        <div style="margin-bottom:8px;">
                            <div class="slider-head"><span>Font Type</span></div>
                            <select class="dark-select" id="sidFontSelect">
                                <option value="'Segoe UI', sans-serif" selected>Segoe UI (Modern Clean)</option>
                                <option value="'Times New Roman', serif">Times New Roman (Formal)</option>
                                <option value="Arial, Helvetica, sans-serif">Arial (Bold Corporate)</option>
                                <option value="Georgia, serif">Georgia (Classic Academic)</option>
                                <option value="'Trebuchet MS', sans-serif">Trebuchet MS (Compact)</option>
                                <option value="'Courier New', monospace">Courier Mono (Tech ID)</option>
                            </select>
                        </div>

                        <div class="slider-block">
                            <div class="slider-head"><span>Font Size Scale</span><span id="sidFontSizeVal">100%</span></div>
                            <input type="range" id="sidFontSizeSlider" min="80" max="130" step="2" value="100">
                        </div>

                        <div class="fmt-bar">
                            <button class="fmt-btn" id="sidFmtBold" title="Bold (B)"><strong>B</strong></button>
                            <button class="fmt-btn" id="sidFmtItalic" title="Italic (I)"><em>I</em></button>
                            <button class="fmt-btn" id="sidFmtUnderline" title="Underline (U)"><u>U</u></button>
                            <button class="fmt-btn" id="sidFmtUpper" title="UPPERCASE">AA</button>
                        </div>

                        <div style="display:flex;gap:10px;align-items:center;margin-top:9px;">
                            <span style="font-size:0.74rem;color:#cbd5e1;">Header:</span>
                            <input type="color" id="sidAccentPicker" value="${this.accentColor}" style="width:26px;height:22px;border:none;background:none;cursor:pointer;">
                            <span style="font-size:0.74rem;color:#cbd5e1;">Text Color:</span>
                            <input type="color" id="sidTextPicker" value="${this.textColor}" style="width:26px;height:22px;border:none;background:none;cursor:pointer;">
                        </div>
                    </div>

                    <div class="panel-box">
                        <div class="panel-title">6. Institution & Card Details</div>
                        <input type="text" class="dark-input" id="sidOrgName" value="${this.orgName}" placeholder="School / College / Company Name" style="margin-bottom:5px;">
                        <input type="text" class="dark-input" id="sidOrgSub" value="${this.orgSub}" placeholder="Address / Tagline" style="margin-bottom:5px;">
                        <input type="text" class="dark-input" id="sidCardTitle" value="${this.cardTitle}" placeholder="Card Title" style="margin-bottom:5px;">
                        <input type="text" class="dark-input" id="sidPersonName" value="${this.personName}" placeholder="Student / Employee Name" style="margin-bottom:5px;">
                        <input type="text" class="dark-input" id="sidPersonRole" value="${this.personRole}" placeholder="Class / Designation" style="margin-bottom:5px;">
                        <input type="text" class="dark-input" id="sidIdNum" value="${this.idNumber}" placeholder="ID / Roll / Emp No." style="margin-bottom:5px;">
                        <input type="text" class="dark-input" id="sidDobBlood" value="${this.dobBlood}" placeholder="DOB / Blood Group" style="margin-bottom:5px;">
                        <input type="text" class="dark-input" id="sidPhoneAddr" value="${this.phoneAddress}" placeholder="Mobile & Address" style="margin-bottom:5px;">
                        <textarea class="dark-input" id="sidBackText" rows="2" style="font-size:0.74rem;" placeholder="Back Side Instructions">${this.backInstructions}</textarea>
                    </div>
                </div>
            </section>

            <main class="final-layout-col" style="display:flex;flex-direction:column;height:100%;overflow:hidden;background:#cbd5e1;">
                <div style="background:#1e293b;color:white;padding:8px 18px;font-size:0.82rem;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #334155;">
                    <span>🪪 <strong>ID Card Print Sheet</strong> (CR80 • 300+ DPI)</span>
                    <span style="color:#38bdf8;font-weight:700;" id="sidOrientBadge">Horizontal (85.6 × 54 mm)</span>
                </div>

                <div style="flex:1;overflow:auto;display:flex;justify-content:center;align-items:flex-start;padding:18px;">
                    <div class="a4-sheet printable-sheet">
                        <div class="id-sheet-grid" id="sidSheetStage"></div>
                    </div>
                </div>

                <div style="background:#0f172a;border-top:1px solid #334155;padding:10px 20px;display:flex;justify-content:space-between;align-items:center;">
                    <span class="creator-badge">✨ Created by <strong>Mahesh</strong></span>
                    <button class="btn btn-print" onclick="window.print()" style="width:auto;padding:10px 24px;">🖨️ Print ID Cards</button>
                </div>
            </main>
        </div>`;
    },

    mount(container) {
        container.innerHTML = this.template();
        window.ActiveSchoolIdTab = this;

        this.renderTemplateGallery('');
        this.renderCards();

        document.getElementById('sidTplSearch').addEventListener('input', (e) => {
            this.renderTemplateGallery(e.target.value.trim().toLowerCase());
        });

        document.getElementById('sidOrientHoriz').addEventListener('click', () => {
            this.orientation = 'horizontal';
            document.getElementById('sidOrientHoriz').classList.add('active');
            document.getElementById('sidOrientVert').classList.remove('active');
            document.getElementById('sidOrientBadge').textContent = 'Horizontal (85.6 × 54 mm)';
            this.renderTemplateGallery(document.getElementById('sidTplSearch').value.trim().toLowerCase());
            this.renderCards();
        });
        document.getElementById('sidOrientVert').addEventListener('click', () => {
            this.orientation = 'vertical';
            document.getElementById('sidOrientVert').classList.add('active');
            document.getElementById('sidOrientHoriz').classList.remove('active');
            document.getElementById('sidOrientBadge').textContent = 'Vertical (54 × 85.6 mm)';
            this.renderTemplateGallery(document.getElementById('sidTplSearch').value.trim().toLowerCase());
            this.renderCards();
        });

        document.getElementById('sidManualFrontInput').addEventListener('change', (e) => {
            PrintUtils.loadFile(e.target.files[0], (url) => {
                this.frontBgUrl = url;
                this.selectedTemplateId = null;
                this.renderTemplateGallery(document.getElementById('sidTplSearch').value.trim().toLowerCase());
                this.renderCards();
            });
            e.target.value = '';
        });

        document.getElementById('sidManualBackInput').addEventListener('change', (e) => {
            PrintUtils.loadFile(e.target.files[0], (url) => {
                this.backBgUrl = url;
                this.renderCards();
            });
            e.target.value = '';
        });

        document.getElementById('sidClearBgBtn').addEventListener('click', () => {
            this.frontBgUrl = null;
            this.backBgUrl = null;
            this.selectedTemplateId = null;
            this.renderTemplateGallery(document.getElementById('sidTplSearch').value.trim().toLowerCase());
            this.renderCards();
        });

        document.getElementById('sidFontSelect').addEventListener('change', (e) => {
            this.fontFamily = e.target.value;
            this.renderCards();
        });

        document.getElementById('sidFontSizeSlider').addEventListener('input', (e) => {
            this.fontScale = parseInt(e.target.value, 10);
            document.getElementById('sidFontSizeVal').textContent = this.fontScale + '%';
            this.renderCards();
        });

        const toggleFmt = (btnId, prop) => {
            document.getElementById(btnId).addEventListener('click', (e) => {
                this[prop] = !this[prop];
                e.currentTarget.classList.toggle('active', this[prop]);
                this.renderCards();
            });
        };
        toggleFmt('sidFmtBold', 'isBold');
        toggleFmt('sidFmtItalic', 'isItalic');
        toggleFmt('sidFmtUnderline', 'isUnderline');
        toggleFmt('sidFmtUpper', 'isUppercase');

        document.getElementById('sidCopiesSlider').addEventListener('input', (e) => {
            this.copiesCount = parseInt(e.target.value, 10);
            document.getElementById('sidCopiesVal').textContent = this.copiesCount;
            this.renderCards();
        });

        document.getElementById('sidCutBtn').addEventListener('click', (e) => {
            this.cutMarksOn = !this.cutMarksOn;
            e.target.textContent = this.cutMarksOn ? '✂️ Cut Marks: ON' : '✂️ Cut Marks: OFF';
            e.target.classList.toggle('active', this.cutMarksOn);
            this.renderCards();
        });

        document.getElementById('sidPhotoInput').addEventListener('change', (e) => {
            PrintUtils.loadFile(e.target.files[0], (dataUrl) => {
                PrintUtils.openCropper({
                    imageSrc: dataUrl,
                    title: '⛶ Crop Student / Employee Photo',
                    aspectRatio: 35 / 45,
                    buttonsHtml: `
                        <div style="color:#94a3b8;font-size:0.85rem;">Center face inside frame</div>
                        <div class="fs-actions">
                            <button class="btn btn-dark" onclick="PrintUtils.cropper.zoom(0.15)">➕ Zoom</button>
                            <button class="btn btn-dark" onclick="PrintUtils.cropper.zoom(-0.15)">➖ Zoom</button>
                            <button class="btn btn-print" onclick="ActiveSchoolIdTab.confirmPhotoCrop()">✅ Set ID Photo</button>
                        </div>`
                });
            });
            e.target.value = '';
        });

        document.getElementById('sidAiCutoutBtn').addEventListener('click', async (e) => {
            if (!this.photoUrl) return alert('Pehle student/employee photo upload karein!');
            const btn = e.target;
            const orig = btn.textContent;
            btn.textContent = '⏳ AI Removing BG...';
            btn.disabled = true;
            try {
                this.photoCutoutUrl = await PrintUtils.removeBackgroundAI(this.photoUrl);
                this.useCutout = true;
                this.renderCards();
            } catch (err) {
                alert('AI Error: ' + err.message);
            } finally {
                btn.textContent = orig;
                btn.disabled = false;
            }
        });

        const bindInput = (id, prop) => {
            document.getElementById(id).addEventListener('input', (e) => {
                this[prop] = e.target.value;
                this.renderCards();
            });
        };
        bindInput('sidOrgName', 'orgName');
        bindInput('sidOrgSub', 'orgSub');
        bindInput('sidCardTitle', 'cardTitle');
        bindInput('sidPersonName', 'personName');
        bindInput('sidPersonRole', 'personRole');
        bindInput('sidIdNum', 'idNumber');
        bindInput('sidDobBlood', 'dobBlood');
        bindInput('sidPhoneAddr', 'phoneAddress');
        bindInput('sidAccentPicker', 'accentColor');
        bindInput('sidTextPicker', 'textColor');
        bindInput('sidBackText', 'backInstructions');
    },

    confirmPhotoCrop() {
        const url = PrintUtils.getCroppedDataUrl(500, 643);
        PrintUtils.closeCropper();
        if (!url) return;
        this.photoUrl = url;
        this.photoCutoutUrl = null;
        this.useCutout = false;
        this.renderCards();
    },

    renderTemplateGallery(filterText) {
        const grid = document.getElementById('sidTemplateGrid');
        const filtered = ID_BACKGROUND_TEMPLATES.filter(t =>
            t.orientation === this.orientation &&
            (t.name.toLowerCase().includes(filterText) || t.category.toLowerCase().includes(filterText))
        );
        const thumbClass = this.orientation === 'vertical' ? 'vert-thumb' : '';
        grid.innerHTML = filtered.map(tpl => `
            <div class="tpl-thumb ${thumbClass} ${this.selectedTemplateId === tpl.id ? 'active' : ''}" onclick="ActiveSchoolIdTab.applyTemplate('${tpl.id}')">
                <img src="${tpl.front}" alt="${tpl.name}">
                <span>${tpl.name}</span>
            </div>
        `).join('');
    },

    applyTemplate(tplId) {
        const tpl = ID_BACKGROUND_TEMPLATES.find(t => t.id === tplId);
        if (!tpl) return;
        this.selectedTemplateId = tpl.id;
        this.frontBgUrl = tpl.front;
        this.backBgUrl = tpl.back || tpl.front;
        if (tpl.accent) {
            this.accentColor = tpl.accent;
            document.getElementById('sidAccentPicker').value = tpl.accent;
        }
        this.renderTemplateGallery(document.getElementById('sidTplSearch').value.trim().toLowerCase());
        this.renderCards();
    },

    renderCards() {
        const stage = document.getElementById('sidSheetStage');
        const orientClass = this.orientation === 'horizontal' ? 'horiz' : 'vert';
        const cutClass = this.cutMarksOn ? 'cut-marks' : '';
        const activePhoto = (this.useCutout && this.photoCutoutUrl) ? this.photoCutoutUrl : (this.photoUrl || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="150"><rect width="100%" height="100%" fill="%23e2e8f0"/><text x="50%" y="52%" font-size="12" fill="%2364748b" text-anchor="middle" font-family="sans-serif">PHOTO</text></svg>');

        const frontBgStyle = this.frontBgUrl ? `background-image:url('${this.frontBgUrl}');` : '';
        const backBgStyle = this.backBgUrl ? `background-image:url('${this.backBgUrl}');` : '';
        const headerBg = this.frontBgUrl ? 'rgba(15, 23, 42, 0.78)' : this.accentColor;

        const s = this.fontScale / 100;
        const fontStyleCss = `
            font-family: ${this.fontFamily};
            font-weight: ${this.isBold ? '700' : '400'};
            font-style: ${this.isItalic ? 'italic' : 'normal'};
            text-decoration: ${this.isUnderline ? 'underline' : 'none'};
            text-transform: ${this.isUppercase ? 'uppercase' : 'none'};
        `;

        let frontHtml = '';
        if (this.orientation === 'horizontal') {
            frontHtml = `
            <div class="cr80-card ${orientClass} ${cutClass}" style="${frontBgStyle} color:${this.textColor}; ${fontStyleCss}">
                <div class="h-header" style="background:${headerBg};">
                    <h4 style="font-size:${(8.5 * s).toFixed(1)}pt;font-weight:800;line-height:1.1;">${this.orgName}</h4>
                    <p style="font-size:${(5.8 * s).toFixed(1)}pt;opacity:0.94;margin-top:1px;">${this.orgSub}</p>
                </div>
                <div class="h-badge" style="color:${this.accentColor};font-size:${(6.0 * s).toFixed(1)}pt;">${this.cardTitle}</div>
                <div class="h-body">
                    <img src="${activePhoto}" class="h-photo" style="border-color:${this.accentColor};">
                    <div class="h-details" style="font-size:${(6.5 * s).toFixed(1)}pt;">
                        <div style="color:${this.accentColor};font-size:${(8.5 * s).toFixed(1)}pt;font-weight:800;margin-bottom:1px;">${this.personName}</div>
                        <div><strong>${this.personRole}</strong></div>
                        <div>${this.idNumber}</div>
                        <div>${this.dobBlood}</div>
                        <div style="font-size:${(5.8 * s).toFixed(1)}pt;margin-top:1px;">${this.phoneAddress}</div>
                    </div>
                </div>
            </div>`;
        } else {
            frontHtml = `
            <div class="cr80-card ${orientClass} ${cutClass}" style="${frontBgStyle} color:${this.textColor}; ${fontStyleCss}">
                <div class="v-header" style="background:${headerBg};">
                    <h4 style="font-size:${(7.5 * s).toFixed(1)}pt;font-weight:800;line-height:1.1;">${this.orgName}</h4>
                    <p style="font-size:${(5.3 * s).toFixed(1)}pt;opacity:0.94;margin-top:1px;">${this.orgSub}</p>
                </div>
                <div class="h-badge" style="color:${this.accentColor};font-size:${(5.8 * s).toFixed(1)}pt;">${this.cardTitle}</div>
                <div class="v-body">
                    <img src="${activePhoto}" class="v-photo" style="border-color:${this.accentColor};">
                    <div class="v-details" style="font-size:${(6.2 * s).toFixed(1)}pt;">
                        <div style="color:${this.accentColor};font-size:${(8.0 * s).toFixed(1)}pt;font-weight:800;margin-bottom:1px;">${this.personName}</div>
                        <div><strong>${this.personRole}</strong></div>
                        <div>${this.idNumber}</div>
                        <div>${this.dobBlood}</div>
                        <div style="font-size:${(5.6 * s).toFixed(1)}pt;margin-top:2px;">${this.phoneAddress}</div>
                    </div>
                </div>
            </div>`;
        }

        const formattedBack = this.backInstructions.split('\n').join('<br>');
        const backHtml = `
        <div class="cr80-card ${orientClass} ${cutClass}" style="${backBgStyle} color:${this.textColor}; ${fontStyleCss}">
            <div class="back-body" style="font-size:${(6.4 * s).toFixed(1)}pt;">
                <div>
                    <div style="font-weight:800;font-size:${(7.0 * s).toFixed(1)}pt;color:${this.accentColor};border-bottom:1px solid ${this.accentColor};padding-bottom:2px;margin-bottom:4px;">
                        TERMS & INSTRUCTIONS
                    </div>
                    <div>${formattedBack}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:auto;">
                    <div style="font-size:${(5.6 * s).toFixed(1)}pt;"><strong>${this.orgName}</strong><br>${this.orgSub}</div>
                    <div style="text-align:center;font-size:${(5.6 * s).toFixed(1)}pt;border-top:1px solid #334155;padding-top:1px;width:20mm;">
                        Authorized Sign
                    </div>
                </div>
            </div>
        </div>`;

        let rowsHtml = '';
        for (let i = 0; i < this.copiesCount; i++) {
            rowsHtml += `<div class="id-pair-row">${frontHtml}${backHtml}</div>`;
        }
        stage.innerHTML = rowsHtml;
    }
};
