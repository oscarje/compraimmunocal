try {
  process.loadEnvFile();
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
const missing = [];
if (!/^GTM-[A-Z0-9]+$/.test(process.env.PUBLIC_GTM_ID || ''))
  missing.push(
    'PUBLIC_GTM_ID: configura el identificador real del contenedor GTM.',
  );
if (process.env.PUBLIC_ANALYTICS_ENABLED !== 'true')
  missing.push(
    'PUBLIC_ANALYTICS_ENABLED: cambia a true para habilitar la integración.',
  );
if (process.env.PUBLIC_PRIVACY_APPROVED !== 'true')
  missing.push(
    'PUBLIC_PRIVACY_APPROVED: habilita la configuración de privacidad para mostrar el consentimiento.',
  );
try {
  const url = new URL(process.env.PUBLIC_SITE_URL || '');
  if (url.protocol !== 'https:' || url.hostname.endsWith('.example'))
    throw new Error('placeholder');
} catch {
  missing.push('PUBLIC_SITE_URL: configura el dominio HTTPS final.');
}
if (missing.length) {
  console.log(
    'Conexión pendiente:\n' +
      missing.map((message) => '- ' + message).join('\n'),
  );
  process.exitCode = 1;
} else {
  console.log(
    'Variables listas. Reconstruye y despliega. Verifica las etiquetas publicadas de GA4 y Clarity con GTM Preview; este comando no accede a tus cuentas ni demuestra recepción de eventos.',
  );
}
console.log('Guía: docs/analytics/connection.md');
