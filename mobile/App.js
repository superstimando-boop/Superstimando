import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const colors = {
  navy: "#173A67",
  navyDark: "#102D54",
  blue: "#3D83C5",
  gold: "#F0B44D",
  cream: "#F7F8FB",
  ink: "#172033",
  muted: "#68738A",
  line: "#DDE3EC",
  white: "#FFFFFF",
};

export default function App() {
  const [screen, setScreen] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [serial, setSerial] = useState("");
  const [message, setMessage] = useState("");
  const [libraryQuery, setLibraryQuery] = useState("");

  const libraryItems = [
    ["PDF", "Resumo de Fotossíntese", "Biologia · Células", "Coletivo"],
    ["DOC", "Exercícios de Derivadas", "Matemática · Cálculo", "Privado"],
    ["PDF", "Mapa de Portugal", "Geografia · Território", "Coletivo"],
  ].filter((item) => item.join(" ").toLowerCase().includes(libraryQuery.toLowerCase()));

  function login() {
    if (!email || password.length < 8) {
      setMessage("Preencha o e-mail e uma senha com pelo menos 8 caracteres.");
      return;
    }
    setMessage("");
    setScreen("twoFactor");
  }

  function activate() {
    if (code.trim().length < 6 || serial.trim().length < 6 || password.length < 10) {
      setMessage("Introduza o convite completo e uma senha com pelo menos 10 caracteres.");
      return;
    }
    setMessage("");
    setScreen("dashboard");
  }

  if (screen === "library") {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar style="dark" />
        <View style={styles.dashboardHeader}>
          <View style={styles.mobileBrand}><View style={styles.mobileMark}><Text style={styles.mobileMarkText}>S+</Text></View><Text style={styles.mobileBrandText}>SABER+</Text></View>
          <Pressable onPress={() => setScreen("dashboard")}><Text style={styles.link}>Fechar</Text></Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.dashboardBody}>
          <Text style={styles.dashboardTitle}>Biblioteca</Text>
          <Text style={styles.dashboardSubtitle}>Encontre e organize os seus materiais.</Text>
          <TextInput style={styles.input} value={libraryQuery} onChangeText={setLibraryQuery} placeholder="Pesquisar conteúdos" placeholderTextColor="#98A2B3" />
          {libraryItems.map(([type, title, meta, visibility]) => (
            <View key={title} style={styles.featureCard}>
              <View style={styles.libraryCardTop}>
                <View style={styles.featureIcon}><Text style={styles.featureIconText}>{type}</Text></View>
                <View style={styles.visibilityBadge}><Text style={styles.visibilityText}>{visibility}</Text></View>
              </View>
              <Text style={styles.featureTitle}>{title}</Text>
              <Text style={styles.featureText}>{meta}</Text>
            </View>
          ))}
          {!libraryItems.length && <View style={styles.emptyMobile}><Text style={styles.featureText}>Nenhum conteúdo encontrado.</Text></View>}
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === "dashboard") {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar style="dark" />
        <View style={styles.dashboardHeader}>
          <View style={styles.mobileBrand}><View style={styles.mobileMark}><Text style={styles.mobileMarkText}>S+</Text></View><Text style={styles.mobileBrandText}>SABER+</Text></View>
          <Pressable style={styles.avatar} onPress={() => setScreen("login")}><Text style={styles.avatarText}>ME</Text></Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.dashboardBody}>
          <Text style={styles.dashboardTitle}>Olá, membro</Text>
          <Text style={styles.dashboardSubtitle}>O que deseja fazer hoje?</Text>
          <Pressable style={styles.featureCard} onPress={() => setScreen("library")}>
            <View style={styles.featureIcon}><Text style={styles.featureIconText}>B</Text></View>
            <Text style={styles.featureTitle}>Biblioteca</Text>
            <Text style={styles.featureText}>Organize conteúdos por cadeira e tema.</Text>
          </Pressable>
          <View style={styles.featureCard}>
            <View style={styles.featureIcon}><Text style={styles.featureIconText}>P</Text></View>
            <Text style={styles.featureTitle}>Projetos</Text>
            <Text style={styles.featureText}>Continue os seus projetos pessoais e coletivos.</Text>
          </View>
          <View style={styles.featureCard}>
            <View style={styles.featureIcon}><Text style={styles.featureIconText}>E</Text></View>
            <Text style={styles.featureTitle}>Aprendizagem</Text>
            <Text style={styles.featureText}>Participe em exercícios, jogos e debates.</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.mobileHeader}>
          <View style={styles.mobileBrand}>
            <View style={styles.headerMark}><Text style={styles.headerMarkText}>S+</Text></View>
            <Text style={styles.headerBrandText}>SABER<Text style={styles.gold}>+</Text></Text>
          </View>
        </View>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.formContainer}>
          <View style={styles.authCard}>
            {screen === "login" && (
              <>
                <Text style={styles.title}>Bem-vindo de volta</Text>
                <Text style={styles.subtitle}>Entre na sua conta para continuar a aprender.</Text>
                {message ? <Text style={styles.error}>{message}</Text> : null}
                <Text style={styles.label}>E-mail ou telefone</Text>
                <TextInput style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="nome@exemplo.com" placeholderTextColor="#98A2B3" />
                <View style={styles.labelRow}><Text style={styles.label}>Senha</Text><Pressable onPress={() => setScreen("recover")}><Text style={styles.link}>Esqueceu a senha?</Text></Pressable></View>
                <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry placeholder="••••••••" placeholderTextColor="#98A2B3" />
                <Pressable style={styles.primary} onPress={login}><Text style={styles.primaryText}>Entrar</Text></Pressable>
                <View style={styles.divider}><View style={styles.dividerLine} /><Text style={styles.dividerText}>ou</Text><View style={styles.dividerLine} /></View>
                <Pressable style={styles.secondary} onPress={() => { setMessage(""); setScreen("invite"); }}><Text style={styles.secondaryText}>Ativar convite</Text></Pressable>
              </>
            )}
            {screen === "invite" && (
              <>
                <Text style={styles.title}>Ativar convite</Text>
                <Text style={styles.subtitle}>Introduza os dados recebidos do administrador.</Text>
                {message ? <Text style={styles.error}>{message}</Text> : null}
                <Text style={styles.label}>Código do convite</Text>
                <TextInput style={styles.input} value={code} onChangeText={(v) => setCode(v.toUpperCase())} autoCapitalize="characters" placeholder="Ex.: SABER-24X" placeholderTextColor="#98A2B3" />
                <Text style={styles.label}>Número de série</Text>
                <TextInput style={styles.input} value={serial} onChangeText={setSerial} placeholder="Ex.: 2026-000123" placeholderTextColor="#98A2B3" />
                <Text style={styles.label}>Criar senha</Text>
                <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry placeholder="Mínimo 10 caracteres" placeholderTextColor="#98A2B3" />
                <Pressable style={styles.primary} onPress={activate}><Text style={styles.primaryText}>Ativar conta</Text></Pressable>
                <Pressable style={styles.backButton} onPress={() => { setMessage(""); setScreen("login"); }}><Text style={styles.link}>Voltar ao login</Text></Pressable>
              </>
            )}
            {screen === "recover" && (
              <>
                <Text style={styles.title}>Recuperar acesso</Text>
                <Text style={styles.subtitle}>Enviaremos um link seguro para o endereço associado à conta.</Text>
                <Text style={styles.label}>E-mail ou telefone</Text>
                <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="nome@exemplo.com" placeholderTextColor="#98A2B3" />
                <Pressable style={styles.primary} onPress={() => setMessage(email.includes("@") ? "Se a conta existir, recebeu um link de recuperação." : "Introduza um e-mail válido.")}><Text style={styles.primaryText}>Enviar recuperação</Text></Pressable>
                <Pressable style={styles.backButton} onPress={() => setScreen("login")}><Text style={styles.link}>Voltar ao login</Text></Pressable>
              </>
            )}
            {screen === "twoFactor" && (
              <>
                <Text style={styles.title}>Verificação adicional</Text>
                <Text style={styles.subtitle}>Introduza o código de seis dígitos enviado para o seu dispositivo confirmado.</Text>
                <View style={styles.otpRow}>
                  {[0,1,2,3,4,5].map((item) => <TextInput key={item} style={styles.otpInput} keyboardType="number-pad" maxLength={1} />)}
                </View>
                {message ? <Text style={styles.error}>{message}</Text> : null}
                <Pressable style={styles.primary} onPress={() => setScreen("dashboard")}><Text style={styles.primaryText}>Confirmar</Text></Pressable>
              </>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, background: colors.cream },
  container: { flex: 1 },
  mobileHeader: { background: colors.navy, height: 176, paddingHorizontal: 24, paddingTop: 38 },
  mobileBrand: { flexDirection: "row", alignItems: "center", gap: 10 },
  headerMark: { width: 44, height: 44, borderRadius: 13, borderWidth: 2, borderColor: "rgba(255,255,255,.8)", alignItems: "center", justifyContent: "center" },
  headerMarkText: { color: colors.white, fontWeight: "900", fontSize: 19 },
  headerBrandText: { color: colors.white, fontSize: 22, fontWeight: "900" },
  gold: { color: colors.gold },
  formContainer: { flexGrow: 1, paddingHorizontal: 20, paddingBottom: 30, marginTop: -64 },
  authCard: { background: colors.white, borderRadius: 20, padding: 22, elevation: 4, shadowColor: "#0B1F3A", shadowOpacity: 0.12, shadowRadius: 16, shadowOffset: { width: 0, height: 8 } },
  title: { color: colors.ink, fontSize: 27, lineHeight: 34, fontWeight: "850", letterSpacing: -0.8 },
  subtitle: { color: colors.muted, fontSize: 15, lineHeight: 23, marginTop: 7, marginBottom: 22 },
  label: { color: colors.ink, fontSize: 14, fontWeight: "750", marginBottom: 8, marginTop: 2 },
  labelRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 12 },
  input: { height: 52, borderWidth: 1, borderColor: colors.line, borderRadius: 12, paddingHorizontal: 14, color: colors.ink, backgroundColor: colors.white, marginBottom: 12 },
  link: { color: colors.blue, fontWeight: "800", fontSize: 13 },
  primary: { height: 52, borderRadius: 12, backgroundColor: colors.navy, alignItems: "center", justifyContent: "center", marginTop: 8 },
  primaryText: { color: colors.white, fontWeight: "850", fontSize: 16 },
  secondary: { height: 52, borderRadius: 12, borderWidth: 1, borderColor: colors.line, alignItems: "center", justifyContent: "center" },
  secondaryText: { color: colors.ink, fontWeight: "850", fontSize: 15 },
  divider: { height: 44, flexDirection: "row", alignItems: "center", gap: 10 },
  dividerLine: { flex: 1, height: 1, backgroundColor: colors.line },
  dividerText: { color: colors.muted, fontSize: 12 },
  backButton: { alignItems: "center", marginTop: 20 },
  error: { backgroundColor: "#FFF1F0", color: "#B42318", borderRadius: 10, padding: 12, marginBottom: 14, fontSize: 13, lineHeight: 18 },
  otpRow: { flexDirection: "row", gap: 5, marginBottom: 10 },
  otpInput: { flex: 1, height: 52, borderWidth: 1, borderColor: colors.line, borderRadius: 10, textAlign: "center", fontSize: 18, fontWeight: "800" },
  dashboardHeader: { height: 72, backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: colors.line, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20 },
  mobileMark: { width: 40, height: 40, borderRadius: 11, backgroundColor: colors.navy, alignItems: "center", justifyContent: "center" },
  mobileMarkText: { color: colors.white, fontWeight: "900" },
  mobileBrandText: { color: colors.navy, fontSize: 19, fontWeight: "900" },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#DCEAF7", alignItems: "center", justifyContent: "center" },
  avatarText: { color: colors.navy, fontWeight: "900", fontSize: 12 },
  dashboardBody: { padding: 28, gap: 14 },
  dashboardTitle: { color: colors.ink, fontSize: 30, fontWeight: "900", letterSpacing: -1 },
  dashboardSubtitle: { color: colors.muted, fontSize: 15, marginBottom: 12 },
  featureCard: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, borderRadius: 16, padding: 20 },
  featureIcon: { width: 42, height: 42, borderRadius: 12, backgroundColor: "#EDF4FB", alignItems: "center", justifyContent: "center" },
  featureIconText: { color: colors.navy, fontWeight: "900" },
  featureTitle: { color: colors.ink, fontSize: 18, fontWeight: "850", marginTop: 16 },
  featureText: { color: colors.muted, lineHeight: 21, marginTop: 5 },
  libraryCardTop: { flexDirection: "row", alignItems: "start", justifyContent: "space-between" },
  visibilityBadge: { borderRadius: 999, backgroundColor: "#EEF2F7", paddingHorizontal: 9, paddingVertical: 5 },
  visibilityText: { color: colors.muted, fontSize: 11, fontWeight: "800" },
  emptyMobile: { borderWidth: 1, borderColor: colors.line, borderRadius: 16, backgroundColor: colors.white, padding: 30, alignItems: "center" },
});
