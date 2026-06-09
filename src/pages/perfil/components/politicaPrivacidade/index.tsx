import { View, Text, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '@/components/screenHeader'
import { StatusBar } from 'expo-status-bar'
import { styles } from './styles'

const SECTIONS = [
  {
    title: '1. Quem Somos',
    text: 'A Campo360 Tecnologias Agrícolas S.A. ("Campo360", "nós" ou "nosso"), inscrita no CNPJ sob o nº 00.000.000/0001-00, é a operadora responsável pelo tratamento dos dados pessoais coletados por meio do aplicativo Campo360. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações.',
  },
  {
    title: '2. Dados Coletados',
    text: 'Coletamos as seguintes categorias de dados:\n\n• Dados de identificação: nome completo e endereço de e-mail, fornecidos no momento do cadastro;\n• Dados de localização: cidade, estado e coordenadas geográficas da propriedade rural, informadas voluntariamente;\n• Dados de uso: registros de animais, culturas, maquinários, vacinas, pesos e produções inseridos pelo próprio Usuário;\n• Dados técnicos: endereço IP, tipo de dispositivo, versão do sistema operacional e logs de acesso, coletados automaticamente para fins de segurança e melhoria do serviço.',
  },
  {
    title: '3. Finalidade do Tratamento',
    text: 'Utilizamos seus dados pessoais para as seguintes finalidades:\n\n• Criar e gerenciar sua conta de acesso;\n• Prestar as funcionalidades de gestão rural do Aplicativo;\n• Personalizar alertas climáticos e notificações com base na sua localização;\n• Garantir a segurança da plataforma e prevenir fraudes;\n• Aprimorar continuamente o Aplicativo com base nos padrões de uso;\n• Cumprir obrigações legais e regulatórias.',
  },
  {
    title: '4. Base Legal (LGPD)',
    text: 'O tratamento de dados realizado pela Campo360 está fundamentado nas seguintes bases legais previstas na Lei nº 13.709/2018 (LGPD):\n\n• Execução de contrato: para operar o serviço contratado pelo Usuário;\n• Legítimo interesse: para segurança da plataforma e melhoria contínua do serviço;\n• Cumprimento de obrigação legal: quando exigido por autoridade competente;\n• Consentimento: para envio de comunicações de marketing, mediante opt-in explícito.',
  },
  {
    title: '5. Compartilhamento de Dados',
    text: 'A Campo360 não vende, aluga ou cede seus dados pessoais a terceiros para fins comerciais. Podemos compartilhar informações com:\n\n• Provedores de infraestrutura de nuvem (servidores e banco de dados), que operam sob contrato de confidencialidade e estão sujeitos a obrigações equivalentes de proteção de dados;\n• Autoridades públicas, quando exigido por lei, decisão judicial ou regulamentação aplicável;\n• Parceiros técnicos para serviços de previsão climática, recebendo apenas dados de localização (cidade e coordenadas).',
  },
  {
    title: '6. Armazenamento e Segurança',
    text: 'Seus dados são armazenados em servidores localizados no Brasil, com adoção de medidas técnicas e organizacionais adequadas para protegê-los contra acesso não autorizado, perda, destruição ou divulgação indevida, incluindo:\n\n• Criptografia em trânsito (HTTPS/TLS) e em repouso;\n• Controle de acesso baseado em função (RBAC);\n• Monitoramento contínuo de atividades suspeitas;\n• Senhas armazenadas com hash seguro (scrypt).\n\nOs dados são retidos pelo período necessário à prestação do serviço ou conforme exigido por lei.',
  },
  {
    title: '7. Seus Direitos como Titular',
    text: 'Em conformidade com a LGPD, você possui os seguintes direitos sobre seus dados pessoais:\n\n• Confirmação e acesso: saber se tratamos seus dados e obter uma cópia;\n• Retificação: corrigir dados incompletos, inexatos ou desatualizados;\n• Anonimização ou exclusão: solicitar a anonimização ou eliminação de dados desnecessários;\n• Portabilidade: receber seus dados em formato estruturado;\n• Revogação do consentimento: retirar consentimentos previamente concedidos;\n• Oposição: opor-se ao tratamento em situações específicas.\n\nPara exercer seus direitos, entre em contato pelo e-mail: privacidade@campo360.com.br.',
  },
  {
    title: '8. Cookies e Tecnologias Similares',
    text: 'O Aplicativo pode utilizar tecnologias de rastreamento local (AsyncStorage) para manter sua sessão ativa e preferências salvas. Não utilizamos cookies de terceiros para publicidade comportamental. Os dados de sessão são apagados automaticamente ao encerrar a conta ou ao efetuar logout.',
  },
  {
    title: '9. Transferência Internacional de Dados',
    text: 'Caso algum dado seja processado fora do Brasil, garantimos que os destinatários oferecem nível de proteção equivalente ao exigido pela LGPD, seja por meio de cláusulas contratuais padrão, seja por estarem localizados em países com nível adequado de proteção reconhecido pela Autoridade Nacional de Proteção de Dados (ANPD).',
  },
  {
    title: '10. Menores de Idade',
    text: 'O Campo360 não é destinado a menores de 18 (dezoito) anos. Não coletamos intencionalmente dados de menores. Caso identifiquemos que coletamos dados de um menor sem autorização dos responsáveis legais, excluiremos essas informações imediatamente.',
  },
  {
    title: '11. Alterações nesta Política',
    text: 'Podemos atualizar esta Política de Privacidade periodicamente. Quando isso ocorrer, publicaremos a versão atualizada no Aplicativo e notificaremos o Usuário por e-mail, com pelo menos 15 (quinze) dias de antecedência para alterações relevantes. O uso continuado do serviço após a entrada em vigor das mudanças implica aceitação da nova Política.',
  },
  {
    title: '12. Encarregado de Dados (DPO)',
    text: 'Nossa Encarregada pelo Tratamento de Dados Pessoais (DPO) está disponível para esclarecer dúvidas, receber solicitações de titulares e atender comunicações da ANPD:\n\nE-mail: dpo@campo360.com.br\nResposta em até 15 dias úteis, conforme prazo legal.',
  },
];

export function PoliticaPrivacidade() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Política de{'\n'}Privacidade</Text>
          <Text style={styles.updated}>Última atualização: Janeiro de 2026</Text>
          <Text style={styles.intro}>
            A sua privacidade é fundamental para nós. Esta política descreve como o Campo360 coleta, utiliza e protege seus dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
          </Text>
        </View>

        {SECTIONS.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionText}>{section.text}</Text>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Campo360 Tecnologias Agrícolas S.A.</Text>
          <Text style={styles.footerText}>Versão do documento: 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}