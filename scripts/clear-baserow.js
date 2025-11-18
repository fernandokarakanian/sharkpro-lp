// Script para limpar todas as linhas da tabela do Baserow

const TABLE_ID = '740354';
const TOKEN = 'Dob2RxjksdO9SdrPFaL5m0VXJNlJpogD';
const API_URL = 'https://api.baserow.io';

async function clearTable() {
  console.log(`\n🗑️  Limpando tabela ${TABLE_ID}...\n`);

  try {
    // Busca todas as linhas
    let page = 1;
    let hasMore = true;
    let totalDeleted = 0;

    while (hasMore) {
      const response = await fetch(
        `${API_URL}/api/database/rows/table/${TABLE_ID}/?page=${page}&size=200`,
        {
          headers: {
            'Authorization': `Token ${TOKEN}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Erro ao buscar linhas: ${response.status}`);
      }

      const data = await response.json();
      const rows = data.results;

      if (rows.length === 0) {
        hasMore = false;
        break;
      }

      // Deleta as linhas em batch
      const rowIds = rows.map(row => row.id);

      const deleteResponse = await fetch(
        `${API_URL}/api/database/rows/table/${TABLE_ID}/batch-delete/`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Token ${TOKEN}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ items: rowIds }),
        }
      );

      if (!deleteResponse.ok) {
        throw new Error(`Erro ao deletar linhas: ${deleteResponse.status}`);
      }

      totalDeleted += rowIds.length;
      console.log(`✅ Deletadas ${rowIds.length} linhas (total: ${totalDeleted})`);

      // Se retornou menos que o tamanho da página, não há mais
      if (rows.length < 200) {
        hasMore = false;
      }
    }

    console.log(`\n🎉 Tabela limpa! Total de linhas deletadas: ${totalDeleted}\n`);

  } catch (error) {
    console.error('❌ Erro:', error.message);
    process.exit(1);
  }
}

clearTable();
