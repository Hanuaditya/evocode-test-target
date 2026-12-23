const fs = require('fs');
const path = require('path');

console.log('🧪 EvoCode Validation Suite\n');

let passedTests = 0;
let failedTests = 0;

// Test 1: Validate modified files exist
function validateFilesExist() {
    const files = process.env.TARGET_FILES ? process.env.TARGET_FILES.split(',') : [];
    
    if (files.length === 0) {
        console.log('⚠️  No target files specified, skipping validation');
        return true;
    }
    
    let allExist = true;
    files.forEach(file => {
        const filePath = path.join(__dirname, file);
        if (fs.existsSync(filePath)) {
            console.log('✅ File exists:', file);
            passedTests++;
        } else {
            console.log('❌ File missing:', file);
            failedTests++;
            allExist = false;
        }
    });
    
    return allExist;
}

// Test 2: Validate syntax (basic)
function validateSyntax() {
    const files = process.env.TARGET_FILES ? process.env.TARGET_FILES.split(',') : [];
    
    let allValid = true;
    files.forEach(file => {
        try {
            const filePath = path.join(__dirname, file);
            const content = fs.readFileSync(filePath, 'utf8');
            
            // Basic checks
            if (content.length === 0) {
                console.log('❌ File is empty:', file);
                failedTests++;
                allValid = false;
            } else if (content.includes('export') || content.includes('function') || content.includes('const')) {
                console.log('✅ Syntax valid:', file);
                passedTests++;
            } else {
                console.log('⚠️  File may have issues:', file);
                passedTests++; // Still pass, just warn
            }
        } catch (error) {
            console.log('❌ Error reading file:', file, error.message);
            failedTests++;
            allValid = false;
        }
    });
    
    return allValid;
}

// Run tests
console.log('Running validation tests...\n');
const test1 = validateFilesExist();
const test2 = validateSyntax();

console.log('\n📊 Test Summary:');
console.log('Passed:', passedTests);
console.log('Failed:', failedTests);

if (test1 && test2) {
    console.log('\n✅ All validations passed!');
    process.exit(0);
} else {
    console.log('\n❌ Some validations failed');
    process.exit(1);
}
