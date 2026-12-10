// Fotos do site. Os arquivos ficam em public/img e são descobertos pelo nome:
//   img/equipe/<chave>.webp                  (girlane, hericles, diva)
//   img/clinica/<nome>.webp                   (fachada, recepcao, sala-1 ...)
//   img/tratamentos/<slug>.webp               (capa do tratamento)
//   img/antes-depois/<slug>-<n>-antes.webp    e  <slug>-<n>-depois.webp
// O manifest.json (gerado por tools/importar-fotos.py) guarda largura e altura.
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { casosInfo } from './data/antes-depois.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const arqManifest = join(raiz, 'public/img/manifest.json');
const manifest = existsSync(arqManifest) ? JSON.parse(readFileSync(arqManifest, 'utf8')) : {};

export const faltando = new Set();

// ?v=<hash> muda sempre que a foto muda, para o navegador não mostrar a versão antiga do cache.
const versoes = {};
const versao = (caminho) => (versoes[caminho] ??= createHash('sha1').update(readFileSync(join(raiz, 'public', caminho))).digest('hex').slice(0, 8));

export function foto(caminho) {
  const m = manifest[caminho];
  return m ? { src: '/' + caminho + '?v=' + versao(caminho), largura: m[0], altura: m[1] } : null;
}

export const fotoEquipe = (chave) => foto(`img/equipe/${chave}.webp`);
// Serviços que ainda não têm foto própria usam uma foto do espaço da clínica como capa.
// Quando chegar a foto do serviço (img/tratamentos/<slug>.webp), ela passa na frente.
const capaReserva = {
  'ultrassom-microfocado': 'img/clinica/consultorio-dra-girlane.webp',
  'botox-para-suor-excessivo': 'img/clinica/atendimento-recepcao.webp',
  'empina-bumbum': 'img/clinica/sala-tratamentos-corporais.webp',
  'gordura-localizada': 'img/tratamentos/drenagem-linfatica.webp',
  'estrias': 'img/clinica/detalhes.webp',
  'celulite': 'img/clinica/sala-tratamentos-corporais.webp',
  'criolipolise': 'img/clinica/recepcao.webp',
  'massagem-relaxante': 'img/tratamentos/massagem-modeladora.webp',
  'massagem-terapeutica': 'img/clinica/sala-de-espera.webp',
};
export const capaServico = (slug) => foto(`img/tratamentos/${slug}.webp`) || (capaReserva[slug] ? foto(capaReserva[slug]) : null);
// Capa com antes (esquerda) e depois (direita) de um resultado, usada nos cartões da página Serviços
export const capaResultado = (slug) => foto(`img/tratamentos/resultado/${slug}.webp`);
// Capas em que o antes fica em cima e o depois embaixo (fotos largas, como sobrancelhas e lábios)
const capasEmPe = [];
export const classeCapa = (slug) => 'cartao-midia capa-resultado' + (capasEmPe.includes(slug) ? ' capa-empilhada' : '');
export const fotoClinica = (nome) => foto(`img/clinica/${nome}.webp`);
export const fotosClinica = () => Object.keys(manifest).filter((k) => k.startsWith('img/clinica/')).map((k) => ({ nome: k.split('/').pop().replace('.webp', ''), ...foto(k) }));

// Casos de antes e depois
const casos = [];
for (const k of Object.keys(manifest)) {
  const m = k.match(/^img\/antes-depois\/(.+)-(\d+)-antes\.webp$/);
  if (!m) continue;
  const depois = foto(`img/antes-depois/${m[1]}-${m[2]}-depois.webp`);
  if (!depois) continue;
  const id = `${m[1]}-${m[2]}`;
  casos.push({ id, servico: m[1], antes: foto(k), depois, ...(casosInfo[id] || {}) });
}
casos.sort((a, b) => a.id.localeCompare(b.id, 'pt', { numeric: true }));

export const todosCasos = () => casos;

/** Até `max` casos dos serviços pedidos, na ordem; completa com outros se `completar`. */
export function casosPara(servicos = [], max = 2, completar = true) {
  const lista = servicos.flatMap((s) => casos.filter((c) => c.servico === s || c.id === s));
  if (completar) for (const c of casos) if (!lista.includes(c)) lista.push(c);
  return [...new Set(lista)].slice(0, max);
}

// Fotos de resultado que não são um par antes/depois (montagens, resultado final, etapas).
// Arquivos: img/galeria/<slug-do-tratamento>-<n>.webp
export const galeriaPara = (slug) => Object.keys(manifest)
  .map((k) => [k, k.match(/^img\/galeria\/(.+)-(\d+)\.webp$/)])
  .filter(([, m]) => m && m[1] === slug)
  .sort((a, b) => Number(a[1][2]) - Number(b[1][2]))
  .map(([k]) => foto(k));
