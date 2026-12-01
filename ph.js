/* PostHog (projeto "Kaiabí"): grava como as pessoas usam o site para a gente melhorar.
   - Não roda na área do dono (/restrito).
   - Todos os campos digitados (CPF, senha, WhatsApp, e-mail) ficam mascarados nas gravações.
   - A chave abaixo é a chave pública do projeto (feita para ficar no navegador), não é segredo.
   Mudar o que é gravado: CLAUDE.md, linha "Comportamento (PostHog)". */
(function () {
  if (/^\/(restrito|admin)(\/|$)/.test(location.pathname)) return;
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  var p = location.pathname, area = p === '/' ? 'inicio' : /^\/portal/.test(p) ? 'portal' : /^\/cadastro/.test(p) ? 'cadastro' : /\/convite/.test(p) ? 'convite' : /\/3d/.test(p) ? 'convite3d' : /^\/apresentacao/.test(p) ? 'institucional' : /^\/plano/.test(p) ? 'plano' : 'loja';
  posthog.init('phc_uqymJDNr7vv7qhCrdiS2o58sdKjobbmhKNFai7VwgV7S', {
    api_host: 'https://us.i.posthog.com',
    person_profiles: 'identified_only',
    capture_pageview: 'history_change',
    capture_pageleave: true,
    session_recording: { maskAllInputs: true, maskTextSelector: '[data-ph-mask]' },
    loaded: function (ph) {
      var dist = null;
      try { var m = /^\/([a-z0-9-]{2,30})(\/|$)/.exec(p); if (area === 'loja' || area === 'convite' || area === 'convite3d') dist = m && m[1]; var k = JSON.parse(localStorage.getItem('kport') || 'null'); if (area === 'portal' && k && k.slug) dist = k.slug } catch (e) { }
      ph.register({ area: area, site: location.hostname, dist: dist });
    }
  });
  /* as lojas e o portal trocam de tela pelo "#": conta cada tela como uma página */
  addEventListener('hashchange', function () { try { posthog.capture('$pageview') } catch (e) { } });
})();
