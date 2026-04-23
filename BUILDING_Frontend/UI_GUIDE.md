# 🎨 UI Navigation Guide

## Page Structure

### Home Page Layout
```
┌─────────────────────────────────────────────────┐
│  Home Icon  │  AI Building Defect Detection    │ Theme
│             │  Computer vision analysis        │ Toggle
├─────────────────────────────────────────────────┤
│ Sidebar │   Powered by Deep Learning            │
│ ├─ Home │   Detect structural defects in secs  │
│ ├─Upload │                                      │
│ ├─History│  ┌──────────────────┐  ┌──────────┐ │
│ └─About  │  │   Upload Zone    │  │ Detection│ │
│          │  │   [Drag & Drop]  │  │  Result  │ │
│ Model    │  │                  │  │ (after   │ │
│ Online ✓ │  └──────────────────┘  │ analysis)│ │
│ v2.4     │                         └──────────┘ │
│ 98.2% acc│  ┌──────────────────────────────────┐│
│          │  │   Recent Analyses                 ││
│          │  │   [History items]                 ││
│          │  └──────────────────────────────────┘│
└─────────────────────────────────────────────────┘
```

### About Page Layout
```
┌─────────────────────────────────────────────────┐
│  Info Icon  │  About This Project              │ Theme
│             │  Learn about our AI system       │ Toggle
├─────────────────────────────────────────────────┤
│ Sidebar │   Building Defect Detection          │
│ ├─ Home │   An advanced AI-powered system...   │
│ ├─Upload │                                      │
│ ├─History│  Problem & Solution Section          │
│ └─About  │  [Cards with details]                │
│          │                                      │
│ Model    │  Technology Stack                    │
│ Online ✓ │  [Grid of tech items]                │
│ v2.4     │                                      │
│ 98.2% acc│  Defect Detection Capabilities       │
│          │  [6 emoji cards]                     │
│          │                                      │
│          │  Model Information                   │
│          │  Features • Tech Stack • Contact     │
└─────────────────────────────────────────────────┘
```

---

## 🧭 Navigation Flow

### Sidebar Navigation
```
┌─────────────────┐
│  Home Button    │ ← Click to go to Home page
│  Upload Button  │ ← Toggles Upload section on Home
│  History Button │ ← Shows History on Home page
│  About Button   │ ← Click to go to About page
└─────────────────┘
```

### How to Navigate

**From Home to About:**
1. Click the "About" icon in the sidebar
2. You'll be taken to the About page
3. The "About" button in sidebar will be highlighted

**From About to Home:**
1. Click the "Home" icon in the sidebar
2. You'll be taken back to the Home page
3. The "Home" button will be highlighted

---

## 🎯 User Actions on Home Page

### 1. Upload Image
```
    [Click to upload]
         ↓
    [Select file or drag]
         ↓
    Image preview appears
```

### 2. Analyze
```
    [Click Analyze button]
         ↓
    Processing animation
         ↓
    Results appear with:
    ✓ Defect type
    ✓ Confidence %
    ✓ Severity level
    ✓ Recommendations
         ↓
    Toast notification
    Item added to history
```

### 3. Clear & Try Again
```
    [Click X button]
         ↓
    Image cleared
    Results cleared
    Upload zone ready again
```

---

## 📱 Responsive Breakpoints

### Desktop (lg)
- Full sidebar visible (64px wide)
- Full navigation labels
- 3-column layout on home page
- Optimal viewing

### Tablet (md)
- Full sidebar visible (80px wide)
- Icon-only navigation labels
- Adjusted layout

### Mobile
- Sidebar hidden
- All content stacked
- Single column layout
- Touch-friendly buttons

---

## 🎨 Color Coding

### Defect Severity
- 🔴 **High** - Structural Cracks, Spalling
- 🟠 **Medium** - Moisture, Algae
- 🟡 **Low** - Paint, Minor Issues
- 🟢 **None** - Normal (No Defects)

### UI Elements
- **Blue** - Primary actions, links
- **Green** - Success states, confirmation
- **Red** - Errors, destructive actions
- **Gray** - Inactive, secondary elements

---

## ⌨️ Keyboard Shortcuts (Future)

```
Home Page:
↑/↓ - Navigate sidebar
Enter - Click active button
Space - Trigger analysis

About Page:
Esc - Return to home
```

---

## 🔔 Toast Notifications

### Success (Green)
```
"Analysis Complete"
"Detected: Major Crack (94% confidence)"
[Appears for 4 seconds]
```

### Error (Red)
```
"Analysis Failed"
"Failed to connect to backend..."
[Appears for 4 seconds]
```

---

## 💡 Tips for Users

1. **Upload Quality**: Clear, well-lit images work best
2. **File Size**: Keep images under 10MB for faster processing
3. **Building Surfaces**: Works on walls, facades, columns, etc.
4. **Multiple Analyses**: Check history to compare results
5. **Dark Mode**: Toggle in header for comfortable viewing

---

**Navigation is intuitive and consistent across all pages!**
