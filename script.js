const presets = {
    python: {
        code: `def calculate_average(numbers):\n    total = 0\n    for i in range(len(numbers)):\n        total += numbers[i]\n    return total / len(numbers)\n\nvals = []\nprint(calculate_average(vals))`,
        error: `Traceback (most recent call last):\n  File "script.py", line 7, in <module>\n    print(calculate_average(vals))\n  File "script.py", line 4, in calculate_average\n    return total / len(numbers)\nZeroDivisionError: division by zero`,
        fix: [
            { type: 'neu', text: '    for i in range(len(numbers)):' },
            { type: 'neu', text: '        total += numbers[i]' },
            { type: 'add', text: '    if len(numbers) == 0: return 0' },
            { type: 'del', text: '    return total / len(numbers)' },
            { type: 'add', text: '    return total / len(numbers)' }
        ],
        steps: [
            "Parsing Abstract Syntax Tree (AST)...",
            "Detected `ZeroDivisionError` at line 4.",
            "Analyzing control flow: `numbers` list is empty.",
            "Querying knowledge base for 'python division by zero handling'...",
            "Hypothesis 1: Wrap in try/except block.",
            "Hypothesis 2: Check for empty list before division.",
            "Selecting Hypothesis 2 for cleaner logic.",
            "Generating patch...",
            "Running unit tests with empty list case...",
            "Tests Passed. Solution verified."
        ]
    },
    react: {
        code: `import React, { useState } from 'react';\n\nfunction Counter() {\n  if (true) {\n    const [count, setCount] = useState(0);\n  }\n  return <div>{count}</div>;\n}`,
        error: `Error: Rendered more hooks than during the previous render.\n    in Counter (at App.js:5)`,
        fix: [
            { type: 'neu', text: 'function Counter() {' },
            { type: 'del', text: '  if (true) {' },
            { type: 'del', text: '    const [count, setCount] = useState(0);' },
            { type: 'del', text: '  }' },
            { type: 'add', text: '  const [count, setCount] = useState(0);' },
            { type: 'neu', text: '  return <div>{count}</div>;' }
        ],
        steps: [
            "Analyzing component structure...",
            "Detected Hook violation: Conditional execution of `useState`.",
            "Reference: React Rules of Hooks (Rule 1).",
            "Docs: 'Don’t call Hooks inside loops, conditions, or nested functions.'",
            "Refactoring code: Moving `useState` to top level.",
            "Validating strict mode compliance...",
            "Build successful."
        ]
    },
    sql: {
        code: `query = "SELECT * FROM users WHERE name = '" + user_input + "'";\ncursor.execute(query)`,
        error: `[Security Audit] High Severity Vulnerability Detected: SQL Injection`,
        fix: [
            { type: 'del', text: 'query = "SELECT * FROM users WHERE name = \'" + user_input + "\'";' },
            { type: 'del', text: 'cursor.execute(query)' },
            { type: 'add', text: 'query = "SELECT * FROM users WHERE name = %s";' },
            { type: 'add', text: 'cursor.execute(query, (user_input,))' }
        ],
        steps: [
            "Scanning for security vulnerabilities...",
            "Detected unsafe string concatenation in SQL query.",
            "Identified potential SQL Injection vector.",
            "Researching parameterized queries for this driver...",
            "Generating secure implementation...",
            "Simulating attack vectors...",
            "Vulnerability mitigated."
        ]
    }
};

const terminalContent = document.getElementById('terminal-content');
const codeInput = document.getElementById('code-input');
const errorInput = document.getElementById('error-input');
const solutionPanel = document.getElementById('solution-panel');
const solutionCode = document.getElementById('solution-code');
let isRunning = false;

function loadPreset(key) {
    if (isRunning) return;
    const data = presets[key];
    codeInput.value = data.code;
    errorInput.value = data.error;

    // reset UI
    reset(false);
}

function addToTerminal(text, type = 'dim') {
    const div = document.createElement('div');
    div.className = `t-line t-${type}`;
    div.textContent = `> ${text}`;
    terminalContent.appendChild(div);
    terminalContent.scrollTop = terminalContent.scrollHeight;
}

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function reset(clearInputs = true) {
    isRunning = false;
    terminalContent.innerHTML = '<div class="line dim">System initialized. Waiting for input...</div>';
    document.querySelectorAll('.step').forEach(s => {
        s.classList.remove('active', 'completed');
    });
    solutionPanel.classList.add('hidden');
    if (clearInputs) {
        codeInput.value = '';
        errorInput.value = '';
    }
}

async function runSimulation() {
    if (isRunning) return;

    const code = codeInput.value;
    const error = errorInput.value;

    if (!code || !error) {
        addToTerminal("Error: Please provide both source code and error log.", "error");
        return;
    }

    isRunning = true;
    solutionPanel.classList.add('hidden');
    terminalContent.innerHTML = '';

    addToTerminal("Initiating Nexus Agent Protocol...", "info");
    await wait(800);

    // Determine which preset matches (rough heuristic) or default
    let scenario = presets.python; // default
    if (code.includes('useState')) scenario = presets.react;
    if (code.includes('SELECT *')) scenario = presets.sql;

    // Step 1: Analyze
    document.getElementById('step-analyze').classList.add('active');
    addToTerminal("Phase 1: Analysis started", "dim");
    await wait(1000);
    addToTerminal(scenario.steps[0], "info");
    await wait(1500);
    addToTerminal(scenario.steps[1], "warn");
    document.getElementById('step-analyze').classList.remove('active');
    document.getElementById('step-analyze').classList.add('completed');

    // Step 2: Research
    document.getElementById('step-research').classList.add('active');
    addToTerminal("Phase 2: Research started", "dim");
    await wait(1000);
    addToTerminal(scenario.steps[2], "info");
    await wait(1200);
    addToTerminal(scenario.steps[3], "info");
    document.getElementById('step-research').classList.remove('active');
    document.getElementById('step-research').classList.add('completed');

    // Step 3: Fix
    document.getElementById('step-fix').classList.add('active');
    addToTerminal("Phase 3: Hypothesizing fixes", "dim");
    await wait(1000);
    addToTerminal(scenario.steps[4], "success");
    if (scenario.steps[5]) {
        await wait(800);
        addToTerminal(scenario.steps[5], "dim");
    }
    document.getElementById('step-fix').classList.remove('active');
    document.getElementById('step-fix').classList.add('completed');

    // Step 4: Test
    document.getElementById('step-test').classList.add('active');
    addToTerminal("Phase 4: Validation sandbox spun up", "dim");
    await wait(1500);
    addToTerminal("Applying patch...", "dim");
    await wait(1000);
    addToTerminal("Running regression tests...", "info");
    await wait(1500);
    addToTerminal(scenario.steps[scenario.steps.length - 1], "success");
    document.getElementById('step-test').classList.remove('active');
    document.getElementById('step-test').classList.add('completed');

    // Show Result
    showSolution(scenario.fix);
    isRunning = false;
}

function showSolution(diffLines) {
    solutionCode.innerHTML = '';
    diffLines.forEach(line => {
        const div = document.createElement('div');
        div.className = `diff-line diff-${line.type}`;
        div.textContent = line.text;
        solutionCode.appendChild(div);
    });
    solutionPanel.classList.remove('hidden');
}

// Event Listeners
document.getElementById('start-agent-btn').addEventListener('click', runSimulation);

// Load default
loadPreset('python');
