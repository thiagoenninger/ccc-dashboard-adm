import { useState } from "react";
import { Button } from "../components/Button/Button";
import { ConfirmDialog } from "../components/ConfirmDialog/ConfirmDialog";
import { EmptyState } from "../components/EmptyState/EmptyState";
import { Fact, FactGrid } from "../components/Fact/Fact";
import { Field } from "../components/Field/Field";
import { FilePickButton } from "../components/FilePickButton/FilePickButton";
import { InlineMessage } from "../components/InlineMessage/InlineMessage";
import { LogoAddButton, LogoSlot } from "../components/LogoSlot/LogoSlot";
import { MediaTile } from "../components/MediaTile/MediaTile";
import { PasswordInput } from "../components/PasswordInput/PasswordInput";
import { PhotoRow } from "../components/PhotoRow/PhotoRow";
import { SearchInput } from "../components/SearchInput/SearchInput";
import { SectionHeader } from "../components/SectionHeader/SectionHeader";
import { SegmentedControl } from "../components/SegmentedControl/SegmentedControl";
import { Status } from "../components/Status/Status";
import { Tabs } from "../components/Tabs/Tabs";
import { TextAction } from "../components/TextAction/TextAction";
import { TimelineBar } from "../components/TimelineBar/TimelineBar";
import { UploadArea } from "../components/UploadArea/UploadArea";
import { WordCount } from "../components/WordCount/WordCount";

const nada = () => {};

/** Folha de conferência dos componentes (só em desenvolvimento): compare com o "CSS dos componentes" do DS. */
export function FolhaComponentes() {
  const [aba, setAba] = useState("todas");
  const [seg, setSeg] = useState(90);
  const [busca, setBusca] = useState("");
  const [dialogo, setDialogo] = useState(false);
  const bloco = {
    display: "flex",
    flexWrap: "wrap",
    gap: "var(--space-24)",
    alignItems: "center",
  };
  return (
    <main
      style={{
        padding: "var(--space-48) var(--space-56) var(--space-96)",
        display: "grid",
        gap: "var(--space-48)",
        maxWidth: "var(--content-max)",
        height: "100vh",
        overflowY: "auto",
      }}
    >
      <h1
        style={{ font: "var(--type-page-title)", textTransform: "uppercase" }}
      >
        Componentes
      </h1>
      <section style={bloco}>
        <Button>Publicar no painel</Button>
        <Button disabled>Publicar no painel</Button>
        <Button ocupado rotuloOcupado="Publicando…">
          Publicar no painel
        </Button>
        <TextAction principal>Duplicar como nova</TextAction>
        <TextAction>Ver</TextAction>
        <TextAction
          disabled
          explicacao="Arquivos em uso não podem ser excluídos."
        >
          Excluir
        </TextAction>
        <FilePickButton onArquivos={nada} aparencia="acaoPrincipal">
          Substituir
        </FilePickButton>
      </section>
      <section style={bloco}>
        <Status tom="muted">Publicado · 14:32</Status>
        <Status tom="warn">Alterações não publicadas</Status>
        <Status>Online</Status>
        <Status tom="warn">Offline desde 08:12</Status>
      </section>
      <Tabs
        rotulo="Ano"
        itens={[
          { id: "todas", rotulo: "Todas" },
          { id: "2025", rotulo: "2025" },
          { id: "n", rotulo: "Fotografias", contagem: 12 },
        ]}
        valor={aba}
        onChange={setAba}
      />
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "36px var(--space-40)",
        }}
      >
        <Field rotulo="Subtítulo">
          {(a) => <input {...a} defaultValue="Fotografias 1950–2020" />}
        </Field>
        <Field rotulo="Início" erro="Use o formato 14.03.2026.">
          {(a) => <input {...a} defaultValue="14/03" />}
        </Field>
        <Field
          rotulo="Frase de abertura"
          variante="lead"
          contagem={<WordCount contagem={24} max={25} />}
        >
          {(a) => (
            <textarea
              {...a}
              rows={3}
              defaultValue="Setenta anos de imagens contam como uma cidade se formou."
            />
          )}
        </Field>
        <Field rotulo="Senha">
          {(a) => <PasswordInput {...a} value="segredo" onChange={nada} />}
        </Field>
      </section>
      <SearchInput
        rotulo="Buscar por título ou curadoria"
        placeholder="Buscar por título ou curadoria"
        value={busca}
        onChange={setBusca}
      />
      <section>
        <SectionHeader
          titulo="6 fotografias"
          lado="Recomendado 4 a 8 · a ordem aqui é a ordem no painel"
        />
        <ol>
          <PhotoRow
            posicao={1}
            total={2}
            foto={{
              title: "Serra do Mar vista da Via Anchieta",
              year: "1958",
              credit:
                "Foto: autor não identificado · Acervo Histórico Municipal",
            }}
            onSelecionar={nada}
            onSubir={nada}
            onDescer={nada}
            onRemover={nada}
          />
          <PhotoRow
            posicao={2}
            total={2}
            selecionada
            foto={{
              title: "Turno da tarde na refinaria",
              year: "1971",
              credit: "Foto: José Almeida · Arquivo do Sindicato",
            }}
            onSelecionar={nada}
            onSubir={nada}
            onDescer={nada}
            onRemover={nada}
          />
        </ol>
        <UploadArea onArquivos={nada}>+ Adicionar fotografias</UploadArea>
      </section>
      <ul style={bloco}>
        <LogoSlot grupo="Apoio" posicao={1} onEnviar={nada} onRemover={nada} />
        <LogoAddButton grupo="Apoio" onClick={nada} />
      </ul>
      <ul
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
          gap: "var(--space-16)",
        }}
      >
        <MediaTile
          nome="refinaria-turno-1971.jpg"
          tipo="photo"
          selecionado
          onSelecionar={nada}
        />
        <MediaTile nome="prefeitura.svg" tipo="logo" onSelecionar={nada} />
      </ul>
      <div style={{ position: "relative", height: 28 }}>
        <TimelineBar estado="em-cartaz" inicio={19} largura={30} />
        <TimelineBar estado="agendada" inicio={50} largura={22} />
        <TimelineBar estado="rascunho" inicio={75} largura={20} />
      </div>
      <FactGrid>
        <Fact rotulo="Exibindo">Versão publicada em 02.12.2026 · 14:32</Fact>
        <Fact rotulo="Última sincronização">Hoje, 14:32</Fact>
        <Fact rotulo="Identificação">EE-SALA01</Fact>
      </FactGrid>
      <SegmentedControl
        rotulo="Voltar à Home após inatividade"
        opcoes={[60, 90, 120].map((v) => ({ valor: v, rotulo: `${v} s` }))}
        valor={seg}
        onChange={setSeg}
      />
      <EmptyState>Nenhuma exposição encontrada.</EmptyState>
      <InlineMessage
        tom="erro"
        acao={<TextAction principal>Tentar novamente</TextAction>}
      >
        Não foi possível carregar. Verifique a conexão.
      </InlineMessage>
      <div>
        <TextAction principal onClick={() => setDialogo(true)}>
          Abrir confirmação
        </TextAction>
        <ConfirmDialog
          aberto={dialogo}
          titulo="Descartar alterações"
          mensagem="Voltar à versão publicada em 02.12.2026 · 14:32?"
          confirmar="Descartar"
          onConfirmar={() => setDialogo(false)}
          onCancelar={() => setDialogo(false)}
        />
      </div>
    </main>
  );
}
