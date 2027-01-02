<?php
/**
 * CalcBucket AI Explanation Endpoint (PHP 8+ / Hostinger Shared Hosting)
 * Replaces Next.js /api/ai/explain route when deployed as a static export on PHP/HTML hosting.
 *
 * Configuration priority:
 * 1. Environment variables: OPENAI_BASE_URL, OPENAI_API_KEY, OPENAI_MODEL
 * 2. Optional sibling file: api/ai/config.php returning ['base_url' => ..., 'api_key' => ..., 'model' => ...]
 * 3. Optional root .env file (blocked from web access by .htaccess)
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

// Handle CORS preflight if needed
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed. Use POST.']);
    exit;
}

function loadEnvFile(string $path): array {
    $vars = [];
    if (!is_file($path) || !is_readable($path)) {
        return $vars;
    }
    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return $vars;
    }
    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || str_starts_with($trimmed, '#')) {
            continue;
        }
        $pos = strpos($trimmed, '=');
        if ($pos === false) {
            continue;
        }
        $key = trim(substr($trimmed, 0, $pos));
        $val = trim(substr($trimmed, $pos + 1));
        $val = trim($val, "\"'");
        $vars[$key] = $val;
    }
    return $vars;
}

$docRoot = $_SERVER['DOCUMENT_ROOT'] ?? dirname(__DIR__, 2);
$envVars = loadEnvFile($docRoot . '/.env');
$configPath = __DIR__ . '/config.php';
$fileConfig = is_file($configPath) ? require $configPath : [];

$baseUrl = getenv('OPENAI_BASE_URL') ?: ($fileConfig['base_url'] ?? ($envVars['OPENAI_BASE_URL'] ?? ''));
$apiKey  = getenv('OPENAI_API_KEY')  ?: ($fileConfig['api_key']  ?? ($envVars['OPENAI_API_KEY']  ?? ''));
$model   = getenv('OPENAI_MODEL')    ?: ($fileConfig['model']    ?? ($envVars['OPENAI_MODEL']    ?? 'auto'));

if ($baseUrl === '' || $apiKey === '' || str_contains($baseUrl, '127.0.0.1') || str_contains($baseUrl, 'localhost')) {
    http_response_code(503);
    echo json_encode([
        'success' => false,
        'error' => 'AI explanation service is not configured for production yet. Set a public OPENAI_BASE_URL and OPENAI_API_KEY in api/ai/config.php or .env on Hostinger.',
    ]);
    exit;
}

$rawBody = file_get_contents('php://input');
$body = json_decode($rawBody ?: '', true);

if (!is_array($body)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid JSON request body.']);
    exit;
}

$result = $body['result'] ?? null;
if ($result === null || ($result === '' && $result !== 0 && $result !== '0')) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Missing calculation result to explain.']);
    exit;
}

$calculatorName = !empty($body['calculatorName']) ? (string)$body['calculatorName'] : 'Scientific Calculator';
$inputs = $body['inputs'] ?? '';
$inputsStr = is_array($inputs) ? json_encode($inputs) : (string)$inputs;
$resultStr = is_array($result) ? json_encode($result) : (string)$result;
$formula = !empty($body['formula']) ? (string)$body['formula'] : '';
$topic = !empty($body['topic']) ? (string)$body['topic'] : '';
$steps = $body['steps'] ?? null;
$stepsStr = is_array($steps) ? implode(' -> ', $steps) : (is_string($steps) ? $steps : '');

$promptLines = [
    'You are the AI Math & Science Tutor for Calcbucket.com.',
    'A user just computed a problem using the "' . $calculatorName . '".',
    '',
    'Computation Details:',
    '- Inputs: ' . $inputsStr,
];
if ($formula !== '') {
    $promptLines[] = '- Formula: ' . $formula;
}
if ($topic !== '') {
    $promptLines[] = '- Topic/Context: ' . $topic;
}
$promptLines[] = '- Exact Engine Output: ' . $resultStr;
if ($stepsStr !== '') {
    $promptLines[] = '- Intermediate Steps: ' . $stepsStr;
}
$promptLines[] = '';
$promptLines[] = 'Instructions:';
$promptLines[] = '1. Provide a concise, clear plain-English explanation of this result and what it represents conceptually.';
$promptLines[] = '2. Explain why this result makes sense intuitively (use a simple analogy or rule of thumb).';
$promptLines[] = '3. Offer 1-2 practical tips, real-world applications, or common pitfalls/units to watch out for.';
$promptLines[] = '4. If rendering math symbols, use standard LaTeX enclosed in single dollar signs like $x^2$ or $\sqrt{x}$.';
$promptLines[] = '5. Keep it concise, accessible, and under 250 words. Do not recalculate or contradict the engine output.';

$prompt = implode("\n", $promptLines);

$endpoint = rtrim($baseUrl, '/') . '/chat/completions';
$payload = json_encode([
    'model' => $model,
    'messages' => [
        [
            'role' => 'system',
            'content' => 'You are an encouraging, expert STEM educator for Calcbucket.com. Your role is to provide crystal-clear intuitive explanations and smart tips for mathematical calculations.',
        ],
        [
            'role' => 'user',
            'content' => $prompt,
        ],
    ],
    'temperature' => 0.3,
    'max_tokens' => 650,
]);

$ch = curl_init($endpoint);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $payload,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $apiKey,
    ],
    CURLOPT_TIMEOUT => 30,
]);

$response = curl_exec($ch);
$curlErr = curl_error($ch);
$httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($response === false) {
    http_response_code(502);
    echo json_encode(['success' => false, 'error' => 'Upstream AI request failed: ' . $curlErr]);
    exit;
}

$decoded = json_decode($response, true);
if ($httpCode >= 400 || !is_array($decoded)) {
    http_response_code($httpCode >= 400 ? $httpCode : 502);
    $errMsg = $decoded['error']['message'] ?? $decoded['error'] ?? 'Upstream AI API returned an error.';
    echo json_encode(['success' => false, 'error' => $errMsg]);
    exit;
}

$explanation = $decoded['choices'][0]['message']['content'] ?? 'No explanation generated.';

echo json_encode([
    'success' => true,
    'explanation' => $explanation,
    'model' => $model,
]);
