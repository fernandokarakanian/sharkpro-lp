// Utilitário para coleta e gerenciamento de UTM parameters

export interface UTMParams {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  utm_term: string | null;
}

const UTM_STORAGE_KEY = 'sharkpro_utm_params';

/**
 * Extrai os parâmetros UTM da URL atual
 */
export function extractUTMFromURL(): UTMParams {
  const params = new URLSearchParams(window.location.search);

  return {
    utm_source: params.get('utm_source'),
    utm_medium: params.get('utm_medium'),
    utm_campaign: params.get('utm_campaign'),
    utm_content: params.get('utm_content'),
    utm_term: params.get('utm_term'),
  };
}

/**
 * Salva os parâmetros UTM no sessionStorage
 */
export function saveUTMParams(utmParams: UTMParams): void {
  // Só salva se houver pelo menos um parâmetro UTM
  const hasAnyUTM = Object.values(utmParams).some(value => value !== null);

  if (hasAnyUTM) {
    sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utmParams));
  }
}

/**
 * Recupera os parâmetros UTM salvos no sessionStorage
 */
export function getSavedUTMParams(): UTMParams {
  const saved = sessionStorage.getItem(UTM_STORAGE_KEY);

  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      return getEmptyUTMParams();
    }
  }

  return getEmptyUTMParams();
}

/**
 * Retorna um objeto UTM vazio
 */
export function getEmptyUTMParams(): UTMParams {
  return {
    utm_source: null,
    utm_medium: null,
    utm_campaign: null,
    utm_content: null,
    utm_term: null,
  };
}

/**
 * Inicializa a coleta de UTMs - deve ser chamado no carregamento da página
 * Extrai UTMs da URL e salva no sessionStorage
 */
export function initUTMTracking(): UTMParams {
  const urlParams = extractUTMFromURL();

  // Se há UTMs na URL, salva (sobrescreve qualquer valor anterior)
  const hasURLParams = Object.values(urlParams).some(value => value !== null);

  if (hasURLParams) {
    saveUTMParams(urlParams);
    return urlParams;
  }

  // Se não há na URL, retorna os salvos anteriormente
  return getSavedUTMParams();
}

/**
 * Obtém os parâmetros UTM atuais (da URL ou salvos)
 */
export function getUTMParams(): UTMParams {
  // Primeiro tenta da URL (caso o usuário tenha chegado com novos UTMs)
  const urlParams = extractUTMFromURL();
  const hasURLParams = Object.values(urlParams).some(value => value !== null);

  if (hasURLParams) {
    return urlParams;
  }

  // Se não há na URL, retorna os salvos
  return getSavedUTMParams();
}

/**
 * Converte UTMParams para objeto plano (remove nulls para envio)
 */
export function utmParamsToObject(utmParams: UTMParams): Record<string, string> {
  const result: Record<string, string> = {};

  Object.entries(utmParams).forEach(([key, value]) => {
    if (value !== null && value !== '') {
      result[key] = value;
    }
  });

  return result;
}
