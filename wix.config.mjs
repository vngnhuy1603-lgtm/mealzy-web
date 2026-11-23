import { defineWixConfig } from '@wix/cli/config';
import { wixCodeDiagnosticsPlugin } from '@wix/wix-code-diagnostics-plugin';

export default defineWixConfig({
  config: {
    projectType: 'App',
    appId: '64e971b3-674f-4885-9d97-2e03d0f3f9ae',
    projectId: 'WIX_CODE',
    codeIdentifier: 'companionApp',
  },
  plugins: [wixCodeDiagnosticsPlugin()],
});
