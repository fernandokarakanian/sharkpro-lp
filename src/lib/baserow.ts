// Serviço de integração com Baserow

export interface FormData {
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  revenue: string;
}

export interface UTMData {
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_content?: string | null;
  utm_term?: string | null;
}

export interface BaserowSubmitData extends FormData, UTMData {
  submitted_date: string;
  submitted_time: string;
  page_url: string;
}

interface BaserowConfig {
  apiUrl: string;
  tableId: string;
  token: string;
}

/**
 * Obtém a configuração do Baserow das variáveis de ambiente
 */
function getBaserowConfig(): BaserowConfig {
  const apiUrl = import.meta.env.VITE_BASEROW_API_URL;
  const tableId = import.meta.env.VITE_BASEROW_TABLE_ID;
  const token = import.meta.env.VITE_BASEROW_TOKEN;

  if (!apiUrl || !tableId || !token) {
    throw new Error(
      'Configuração do Baserow incompleta. Verifique as variáveis de ambiente: ' +
      'VITE_BASEROW_API_URL, VITE_BASEROW_TABLE_ID, VITE_BASEROW_TOKEN'
    );
  }

  return { apiUrl, tableId, token };
}

/**
 * Mapeia os nomes dos campos do formulário para os nomes das colunas no Baserow
 * Ajuste este mapeamento conforme os nomes das suas colunas no Baserow
 */
function mapFieldsToBaserow(data: BaserowSubmitData): Record<string, string> {
  return {
    // Campos do formulário - nomes conforme sua tabela no Baserow
    'Nome': data.name,
    'Empresa': data.company || '',
    'Email': data.email,
    'Whatsapp': data.whatsapp,
    'Faturamento': data.revenue || '',

    // UTM parameters
    'UTM Source': data.utm_source || '',
    'UTM Medium': data.utm_medium || '',
    'UTM Campaign': data.utm_campaign || '',
    'UTM Content': data.utm_content || '',
    'UTM Term': data.utm_term || '',

    // Metadados
    'Data Envio': data.submitted_date,
    'Hora de Envio': data.submitted_time,
    'URL Pagina': data.page_url,
  };
}

/**
 * Envia os dados do formulário para o Baserow
 */
export async function submitToBaserow(
  formData: FormData,
  utmData: UTMData
): Promise<{ success: boolean; error?: string }> {
  try {
    const config = getBaserowConfig();

    // Formata data e hora no padrão brasileiro
    const now = new Date();
    const brazilDate = now.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
    const brazilTime = now.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    const submitData: BaserowSubmitData = {
      ...formData,
      ...utmData,
      submitted_date: brazilDate,
      submitted_time: brazilTime,
      page_url: window.location.href,
    };

    const baserowData = mapFieldsToBaserow(submitData);

    const response = await fetch(
      `${config.apiUrl}/api/database/rows/table/${config.tableId}/?user_field_names=true`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Token ${config.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(baserowData),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Baserow error response:', errorData);

      throw new Error(
        errorData.error || errorData.detail || `HTTP error ${response.status}`
      );
    }

    const result = await response.json();
    console.log('Baserow submission successful:', result);

    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
    console.error('Error submitting to Baserow:', errorMessage);

    return {
      success: false,
      error: errorMessage
    };
  }
}

/**
 * Testa a conexão com o Baserow
 */
export async function testBaserowConnection(): Promise<boolean> {
  try {
    const config = getBaserowConfig();

    const response = await fetch(
      `${config.apiUrl}/api/database/rows/table/${config.tableId}/?user_field_names=true&size=1`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Token ${config.token}`,
        },
      }
    );

    return response.ok;
  } catch {
    return false;
  }
}
