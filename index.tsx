import { useMemo, useState } from 'react';
import { SafeAreaView, FlatList, Text, View, Pressable, StyleSheet, TextInput } from 'react-native';
import { pdfCatalogue } from './catalogue';

type Unit = {
  id: string; name: string; faction: string; power?: number;
  profile?: Record<string, string>; weapons?: Array<{name:string;type?:string;range?:string;attacks?:string;pap?:string;pac?:string;abilities?:string}>;
  abilities?: string[]; keywords?: string[]; factionKeywords?: string[];
  tacticalRole?: string; roleVerified?: boolean; roleSource?: string; source?: string;
  sourceText?: string; dataStatus?: string;
};
const units = pdfCatalogue as unknown as Unit[];
const C={bg:'#111315',panel:'#1b1f22',panel2:'#242a2e',gold:'#c6a45a',muted:'#a8afb4',white:'#f4f1e9',green:'#67b58a'};
const tabs=['Accueil','Armées','Bibliothèque','Bataille'];
export default function Home(){
 const [tab,setTab]=useState('Accueil');
 const [query,setQuery]=useState('');
 const [faction,setFaction]=useState('Toutes');
 const [expanded,setExpanded]=useState<string|null>(null);
 const factions=useMemo(()=>['Toutes',...Array.from(new Set(units.map(u=>u.faction))).sort((a,b)=>a.localeCompare(b,'fr'))],[ ]);
 const filtered=useMemo(()=>units.filter(u=>(faction==='Toutes'||u.faction===faction)&&(!query.trim()||[u.name,u.faction,...(u.keywords||[]),...(u.factionKeywords||[])].join(' ').toLowerCase().includes(query.trim().toLowerCase()))),[query,faction]);
 return <SafeAreaView style={s.safe}>
  <View style={s.header}><Text style={s.kicker}>WARHAMMER 40,000</Text><Text style={s.logo}>APOCALYPSE</Text><Text style={s.sub}>COMPANION · ASSISTANT DE BATAILLE</Text></View>
  <View style={s.tabs}>{tabs.map(t=><Pressable key={t} onPress={()=>setTab(t)} style={[s.tab,tab===t&&s.tabOn]}><Text style={[s.tabText,tab===t&&{color:C.gold}]}>{t}</Text></Pressable>)}</View>
  {tab==='Bibliothèque' ? <View style={{flex:1}}>
    <View style={s.libraryHead}><Text style={s.h1}>Bibliothèque des unités</Text><Text style={s.muted}>{filtered.length} fiche(s) affichée(s) sur {units.length} indexée(s)</Text>
      <TextInput value={query} onChangeText={setQuery} placeholder="Rechercher une unité ou un mot-clé…" placeholderTextColor={C.muted} style={s.search}/>
      <FlatList horizontal data={factions} keyExtractor={x=>x} showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:7,paddingVertical:9}} renderItem={({item})=><Pressable onPress={()=>setFaction(item)} style={[s.filter,item===faction&&s.filterOn]}><Text style={{color:item===faction?C.bg:C.white,fontSize:11,fontWeight:'700'}}>{item}</Text></Pressable>}/>
    </View>
    <FlatList data={filtered} keyExtractor={u=>u.id} contentContainerStyle={{padding:14,paddingBottom:30,gap:10}} initialNumToRender={12} windowSize={8} renderItem={({item:u})=><View style={s.unitCard}>
      <View style={s.unitTop}><View style={{flex:1}}><Text style={s.eyebrow}>{u.faction} · {u.power??'—'} PR</Text><Text style={s.unitName}>{u.name}</Text></View><View style={[s.status,{backgroundColor:u.roleVerified? '#234a38':'#4a4026'}]}><Text style={{color:u.roleVerified?C.green:C.gold,fontSize:10,fontWeight:'800'}}>{u.roleVerified?'RÔLE VALIDÉ':'À VÉRIFIER'}</Text></View></View>
      {u.tacticalRole&&<Text style={s.role}>Rôle tactique : {u.tacticalRole}</Text>}
      <View style={s.profile}>{Object.entries(u.profile||{}).map(([k,v])=><View key={k} style={s.stat}><Text style={s.statKey}>{k}</Text><Text style={s.statVal}>{v}</Text></View>)}</View>
      <Pressable onPress={()=>setExpanded(expanded===u.id?null:u.id)}><Text style={s.details}>{expanded===u.id?'Masquer les détails':'Voir armes, aptitudes, mots-clés et source  ›'}</Text></Pressable>
      {expanded===u.id&&<View style={s.detail}><Text style={s.detailText}>Armes : {(u.weapons||[]).map(w=>w.name).join(', ')||'transcription source à consulter'}</Text><Text style={s.detailText}>Aptitudes : {(u.abilities||[]).join(', ')||'—'}</Text><Text style={s.detailText}>Mots-clés : {(u.keywords||[]).join(', ')||'—'}</Text><Text style={s.detailText}>Source : {u.source||'Non renseignée'}</Text>{u.roleSource&&<Text style={s.detailText}>Validation du rôle : {u.roleSource}</Text>}<Text style={s.detailText}>{u.dataStatus||''}</Text></View>}
    </View>}/>
  </View> : <FlatList data={[]} renderItem={null} ListHeaderComponent={<View style={s.body}>
    {tab==='Accueil'&&<><Text style={s.h1}>Centre de commandement</Text><Text style={s.muted}>Prépare tes armées et accompagne chaque phase de la bataille.</Text><View style={s.hero}><Text style={s.gold}>NOUVELLE BATAILLE</Text><Text style={s.heroTitle}>La guerre commence ici.</Text><Text style={s.muted}>Le catalogue contient {units.length} fiches indexées.</Text><Pressable style={s.button} onPress={()=>setTab('Bibliothèque')}><Text style={s.buttonText}>Ouvrir la bibliothèque</Text></Pressable></View></>}
    {tab==='Armées'&&<><Text style={s.h1}>Mes armées</Text><Text style={s.muted}>Le constructeur de listes sera développé dans une prochaine étape.</Text></>}
    {tab==='Bataille'&&<><Text style={s.h1}>Assistant de bataille</Text>{['Initiative','Ordres','Action','Dégâts'].map((p,i)=><View key={p} style={s.phase}><Text style={s.phaseNo}>0{i+1}</Text><Text style={s.rowTitle}>Phase de {p}</Text></View>)}</>}
  </View>} />}
 </SafeAreaView>;
}
const s=StyleSheet.create({safe:{flex:1,backgroundColor:C.bg},header:{paddingHorizontal:22,paddingTop:15,paddingBottom:13,borderBottomWidth:1,borderColor:'#33383c'},kicker:{color:C.muted,fontSize:10,letterSpacing:3},logo:{color:C.white,fontSize:28,fontWeight:'900',letterSpacing:2,marginTop:4},sub:{color:C.gold,fontSize:9,letterSpacing:2,marginTop:3},tabs:{flexDirection:'row',paddingHorizontal:5,borderBottomWidth:1,borderColor:'#33383c'},tab:{flex:1,paddingVertical:12,alignItems:'center',borderBottomWidth:2,borderBottomColor:'transparent'},tabOn:{borderBottomColor:C.gold},tabText:{color:C.muted,fontSize:10,fontWeight:'700'},libraryHead:{paddingHorizontal:15,paddingTop:16},h1:{color:C.white,fontSize:22,fontWeight:'800',marginBottom:5},muted:{color:C.muted,fontSize:12,lineHeight:18},search:{backgroundColor:C.panel,color:C.white,borderWidth:1,borderColor:'#3a4146',borderRadius:9,paddingHorizontal:12,paddingVertical:11,marginTop:12},filter:{backgroundColor:C.panel2,borderRadius:18,paddingHorizontal:12,paddingVertical:8},filterOn:{backgroundColor:C.gold},unitCard:{backgroundColor:C.panel,borderRadius:12,padding:13,borderWidth:1,borderColor:'#30363a'},unitTop:{flexDirection:'row',alignItems:'center',gap:8},eyebrow:{color:C.muted,fontSize:9,letterSpacing:1},unitName:{color:C.white,fontSize:16,fontWeight:'800',marginTop:3},status:{paddingHorizontal:8,paddingVertical:6,borderRadius:6},role:{color:C.gold,fontSize:12,fontWeight:'700',marginTop:9},profile:{flexDirection:'row',flexWrap:'wrap',gap:7,marginTop:10},stat:{backgroundColor:C.panel2,minWidth:42,paddingHorizontal:8,paddingVertical:6,borderRadius:6,alignItems:'center'},statKey:{color:C.muted,fontSize:9},statVal:{color:C.white,fontWeight:'800',fontSize:12,marginTop:2},details:{color:C.gold,fontSize:11,fontWeight:'700',marginTop:12},detail:{borderTopWidth:1,borderColor:'#343a3e',marginTop:10,paddingTop:9,gap:5},detailText:{color:C.muted,fontSize:11,lineHeight:16},body:{padding:18},hero:{backgroundColor:C.panel,borderWidth:1,borderColor:'#55482c',borderRadius:14,padding:18,marginTop:20},gold:{color:C.gold,fontSize:10,fontWeight:'800',letterSpacing:2},heroTitle:{color:C.white,fontSize:21,fontWeight:'800',marginVertical:9},button:{backgroundColor:C.gold,padding:12,borderRadius:8,alignSelf:'flex-start',marginTop:16},buttonText:{color:'#171717',fontWeight:'900',fontSize:12},phase:{backgroundColor:C.panel,padding:14,borderRadius:10,marginTop:10,flexDirection:'row',alignItems:'center',gap:12},phaseNo:{color:C.gold,fontWeight:'900',fontSize:19},rowTitle:{color:C.white,fontSize:14,fontWeight:'700'}});
