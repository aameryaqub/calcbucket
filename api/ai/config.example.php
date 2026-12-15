<?php
/**
 * Copy this file to config.php on Hostinger (or set environment variables)
 * to configure the /api/ai/explain PHP endpoint.
 * Note: config.php is blocked from direct web access via .htaccess.
 */
return [
    'base_url' => 'https://api.openai.com/v1',
    'api_key'  => 'YOUR_API_KEY_HERE',
    'model'    => 'gpt-4o-mini',
];
