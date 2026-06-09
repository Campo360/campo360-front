import { View, Text, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ScreenHeader } from '@/components/screenHeader'
import { StatusBar } from 'expo-status-bar'
import { styles } from './styles'

const SECTIONS = [
  {
    title: '1. Aceitação dos Termos',
    text: 'Ao baixar, instalar ou utilizar o aplicativo Campo360 ("Aplicativo"), você ("Usuário") declara ter lido, compreendido e concordado integralmente com estes Termos de Uso ("Termos"). Caso não concorde com qualquer disposição aqui prevista, você deve cessar imediatamente o uso do Aplicativo e remover o mesmo de seu dispositivo.\n\nEstes Termos constituem um contrato vinculante entre o Usuário e a Campo360 Tecnologias Agrícolas S.A., inscrita no CNPJ sob o nº 00.000.000/0001-00, com sede em São Paulo — SP ("Campo360").',
  },
  {
    title: '2. Descrição do Serviço',
    text: 'O Campo360 é uma plataforma de gestão rural que oferece recursos para controle de culturas agrícolas, manejo de rebanhos, monitoramento de maquinários, registro de vacinações, controle de produção de leite e ovos, consulta de previsão climática e geração de relatórios gerenciais.\n\nO Aplicativo é disponibilizado para uso pessoal e profissional de produtores rurais, pecuaristas e agricultores. Os dados exibidos — incluindo estimativas climáticas e indicadores de produtividade — têm caráter exclusivamente informativo e de apoio à decisão.',
  },
  {
    title: '3. Cadastro e Conta',
    text: 'Para acessar as funcionalidades do Aplicativo, o Usuário deve criar uma conta fornecendo nome completo, endereço de e-mail válido e senha. O Usuário é o único responsável pela veracidade das informações fornecidas e pela segurança de suas credenciais de acesso.\n\nÉ vedado compartilhar a conta com terceiros, criar contas em nome de outras pessoas sem autorização expressa, ou utilizar informações de cadastro falsas. A Campo360 reserva-se o direito de suspender ou encerrar contas que violem estas disposições, sem aviso prévio.',
  },
  {
    title: '4. Uso Permitido e Restrições',
    text: 'O Usuário pode utilizar o Aplicativo para fins lícitos relacionados à gestão de sua propriedade rural. São expressamente vedados:\n\n• Reproduzir, copiar, vender, revender ou explorar comercialmente qualquer parte do Aplicativo sem autorização prévia por escrito da Campo360;\n• Realizar engenharia reversa, descompilar ou tentar extrair o código-fonte do Aplicativo;\n• Utilizar robôs, scripts ou qualquer método automatizado para acessar o serviço;\n• Inserir dados falsos, incompletos ou fraudulentos;\n• Praticar qualquer ato que possa causar sobrecarga ou dano à infraestrutura do serviço;\n• Utilizar o Aplicativo para fins ilícitos ou que violem a legislação brasileira vigente.',
  },
  {
    title: '5. Propriedade Intelectual',
    text: 'Todos os direitos relativos ao Aplicativo, incluindo mas não se limitando a marca, logotipo, interface, código-fonte, design, textos, funcionalidades e bases de dados, são de propriedade exclusiva da Campo360 e estão protegidos pela legislação brasileira de propriedade intelectual (Lei nº 9.279/1996 e Lei nº 9.610/1998).\n\nO uso do Aplicativo não transfere ao Usuário qualquer direito de propriedade intelectual. É proibida a reprodução ou uso do nome "Campo360" ou de qualquer elemento de sua identidade visual sem autorização expressa.',
  },
  {
    title: '6. Limitação de Responsabilidade',
    text: 'As informações disponibilizadas pelo Campo360 — incluindo previsões climáticas, estimativas de produtividade, alertas de manutenção e indicadores de rebanho — são fornecidas "no estado em que se encontram" e têm caráter exclusivamente de apoio à decisão.\n\nA Campo360 não garante resultados específicos de produção agrícola ou pecuária decorrentes do uso do Aplicativo, não se responsabilizando por perdas diretas ou indiretas, lucros cessantes, danos emergentes ou qualquer outro prejuízo resultante de decisões tomadas com base nas informações exibidas.\n\nAs previsões climáticas são obtidas de fontes públicas de terceiros e podem conter imprecisões. Decisões de grande impacto financeiro ou agronômico devem sempre ser tomadas com o suporte de profissionais habilitados.',
  },
  {
    title: '7. Dados Pessoais e LGPD',
    text: 'O tratamento dos dados pessoais coletados pelo Aplicativo é realizado em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD). Os dados são utilizados exclusivamente para operar e melhorar o serviço, personalizar a experiência do Usuário e garantir a segurança da plataforma.\n\nA Campo360 não vende, aluga ou compartilha dados pessoais com terceiros para fins comerciais. Para exercer seus direitos de acesso, retificação, exclusão ou portabilidade de dados, o Usuário pode entrar em contato pelo e-mail indicado na seção "Contato" destes Termos. Mais detalhes estão disponíveis na nossa Política de Privacidade.',
  },
  {
    title: '8. Modificações nos Termos',
    text: 'A Campo360 reserva-se o direito de alterar estes Termos a qualquer momento. Modificações relevantes serão comunicadas ao Usuário por meio de notificação no Aplicativo ou por e-mail cadastrado, com antecedência mínima de 15 (quinze) dias corridos.\n\nO uso continuado do Aplicativo após a entrada em vigor das alterações será considerado aceitação dos novos Termos. Caso o Usuário não concorde com as modificações, deverá encerrar sua conta antes da data de vigência das mudanças.',
  },
  {
    title: '9. Vigência e Rescisão',
    text: 'Estes Termos entram em vigor na data de criação da conta pelo Usuário e permanecem válidos enquanto a conta estiver ativa. O Usuário pode encerrar sua conta a qualquer momento por meio das configurações do Aplicativo ou solicitando ao suporte.\n\nA Campo360 pode suspender ou encerrar o acesso do Usuário imediatamente, sem necessidade de aviso prévio, em caso de violação destes Termos, prática de atos ilícitos ou por razões operacionais devidamente justificadas.',
  },
  {
    title: '10. Disposições Gerais',
    text: 'Estes Termos são regidos pelas leis da República Federativa do Brasil. Para dirimir quaisquer controvérsias decorrentes deste instrumento, fica eleito o foro da Comarca de São Paulo — SP, com renúncia expressa a qualquer outro, por mais privilegiado que seja.\n\nA eventual invalidade ou ineficácia de qualquer disposição destes Termos não afetará a validade das demais cláusulas, que permanecerão em pleno vigor.',
  },
  {
    title: '11. Contato',
    text: 'Para dúvidas, solicitações ou reclamações relacionadas a estes Termos ou ao Aplicativo, o Usuário pode entrar em contato com a Campo360 pelos seguintes canais:\n\nE-mail: suporte@campo360.com.br\nAtendimento: segunda a sexta, das 8h às 18h (horário de Brasília)\n\nTentaremos responder todas as solicitações em até 5 (cinco) dias úteis.',
  },
]

export function TermosDeUso() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar style="dark" />
      <ScreenHeader />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Termos de Uso</Text>
          <Text style={styles.updated}>Última atualização: Janeiro de 2026</Text>
          <Text style={styles.intro}>
            Leia atentamente antes de utilizar o aplicativo Campo360. Ao criar sua conta ou continuar usando o serviço, você concorda com as condições abaixo.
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