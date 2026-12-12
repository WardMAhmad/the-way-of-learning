import React, {useState} from 'react';
import {languages,searchLessons} from './data.ts';
import Sidebar from './components/Sidebar.jsx';
import Progress from './components/Progress.jsx';
import LessonContent from './components/LessonContent.jsx';
import LanguageInfo from './components/LanguageInfo.jsx';
import LearningGoals from './components/LearningGoals.jsx';
import CountryContent from './components/CountryContent.jsx';
const countries=['Germany','Spain','Türkiye','South Korea','Italy','United Kingdom'];
const capitals=['Berlin','Madrid','Ankara','Seoul','Rome','London'];
const codes=['DE','ES','TR','KR','IT','EN'];
const levels=['A1 – Beginner','A2 – Elementary','B1 – Intermediate','B2 – Upper Intermediate'];
const types=['Foundations • Basic vocabulary • Simple sentences','Daily conversation • Grammar • Past tense','Connected sentences • Opinions • Narration','Advanced grammar • Complex communication • Formal language'];
function App(){
 const [language,setLanguage]=useState(0);
 const [page,setPage]=useState('home');
 const [level,setLevel]=useState(0);
 const [lesson,setLesson]=useState(0);
 const [progress,setProgress]=useState([0,0,0,0,0,0]);
 const [query,setQuery]=useState('');
 const [searchText,setSearchText]=useState('');
 function changeSearch(value){setSearchText(value);if(value.trim()==='')setQuery('');}
 function runSearch(){setQuery(searchText);}
 const data=languages[language];
 const completed=progress[language];
 const total=data.titles.length;
 function chooseLanguage(i){setLanguage(i);setPage('home');setQuery('');setSearchText('');setLevel(0);}
 function chooseCountry(i){setLanguage(i);setPage('country');setQuery('');setSearchText('');}
 function start(j){let n=0;for(let i=0;i<j;i++){n+=data.sizes[i];}return n;}
 function levelCount(j){let n=0;for(let i=start(j);i<start(j)+data.sizes[j];i++){if(i<completed)n++;}return n;}
 function status(i){if(i<completed)return 'Completed';if(i===completed)return 'Unlocked';return 'Locked';}
 function openLesson(i){if(i<0 || i>=total || i>completed)return;for(let j=0;j<4;j++){if(i>=start(j)&&i<start(j)+data.sizes[j])setLevel(j);}setLesson(i);setPage('lesson');}
 function finish(next){if(lesson===completed){setProgress(previous=>previous.map((n,i)=>i===language?n+1:n));}if(next && lesson+1<total){let id=lesson+1;setLesson(id);for(let j=0;j<4;j++){if(id>=start(j)&&id<start(j)+data.sizes[j])setLevel(j);}}else{setPage('board');}}
 const results=searchLessons(data.titles,query);
 return <>
 <header className="learnify-header">
  <div className="learnify-brand">Learnify</div>
  <nav className="learnify-nav">
   <button className="learning-active" onClick={()=>setPage('home')}>Learning</button>
   <span>Practice</span><span>Review</span><span>Quizzes</span><span>My Progress</span>
  </nav>
 </header>
 <div className="site-shell"><Sidebar language={language} page={page} onLanguage={chooseLanguage} onCultures={()=>setPage('cultures')}/><main className="dashboard">
 {page==='home' && <><div className="top-heading"><h1>{data.name} Learning Dashboard</h1><div className="top-search"><input id="lessonSearch" aria-label="Search lessons" value={searchText} placeholder="Search lessons..." onChange={event=>changeSearch(event.target.value)} onKeyDown={event=>{if(event.key==='Enter')runSearch();}}/><button onClick={runSearch}>Search</button></div></div><p className="intro">Your language learning journey</p>
 {query.trim()!=='' && <section className="dash-panel"><p>{results.length} lessons found</p>{data.titles.map((title,i)=>results.indexOf(title)!==-1 && <div className="resource-item" key={i}><p>{title} — {status(i)}</p><button disabled={i>completed} onClick={()=>openLesson(i)}>Open Lesson</button></div>)}</section>}
 <div className="dash-layout"><div className="dash-side"><section className="dash-panel progress-panel"><h2>Level Progress</h2><div className="progress-circle"><p>{Math.round(completed*100/total)}%</p></div><Progress completed={completed} total={total}/></section><LanguageInfo language={language}/></div><div className="dash-main"><section className="dash-panel learning-tools"><h2>Continue Learning</h2><p>{completed<total?data.titles[completed]:'All lessons completed!'}</p><button disabled={completed===total} onClick={()=>openLesson(completed)}>Continue Lesson</button></section><h2>Your Levels</h2>{levels.map((name,j)=><section key={j} className={'dash-panel level'+j}><h2>{name}</h2><p className="types">{types[j]}</p><Progress completed={levelCount(j)} total={data.sizes[j]}/><button onClick={()=>{setLevel(j);setPage('board');}}>View Lessons</button></section>)}<LearningGoals language={language}/></div></div></>}
 {page==='board' && <><button onClick={()=>setPage('home')}>Back to levels</button><h1>Lessons Progress</h1><p>{levels[level]} — Complete lessons in order</p><Progress completed={levelCount(level)} total={data.sizes[level]}/><div className="tiles">{data.titles.map((title,i)=>i>=start(level)&&i<start(level)+data.sizes[level]&&<div className="tile" key={i}><h2>{i-start(level)+1}</h2><p>{status(i)}</p><h3>{title}</h3><button disabled={i>completed} onClick={()=>openLesson(i)}>Open Lesson</button></div>)}</div></>}
 {page==='lesson' && <div className="lesson"><button onClick={()=>setPage('board')}>Back to lessons</button><LessonContent language={language} lesson={lesson}/><div className="lesson-navigation"><button disabled={lesson===0} onClick={()=>openLesson(lesson-1)}>Previous Lesson</button><button onClick={()=>finish(false)}>Mark as Completed</button><button onClick={()=>finish(true)}>Complete &amp; Next</button></div></div>}
 {page==='cultures' && <><h1>Explore Languages &amp; Cultures</h1><p className="intro">Choose a country to discover its heritage, traditions and food.</p><div className="culture-grid">{countries.map((country,i)=><section key={i} className="dash-panel culture-card"><h2>{codes[i]} · {country}</h2><p>Capital: {capitals[i]}</p><button className="culture-link" onClick={()=>chooseCountry(i)}>Discover {country}</button></section>)}</div></>}
 {page==='country' && <><button onClick={()=>setPage('cultures')}>Back to Languages</button><div className="country-nav">{countries.map((country,i)=><button key={i} className="culture-link" onClick={()=>chooseCountry(i)}>{codes[i]} · {country}</button>)}</div><CountryContent language={language}/><button className="culture-link" onClick={()=>chooseLanguage(language)}>Learn {data.name}</button></>}
 </main></div>
 <footer className="learnify-footer">Learnify — Learn Without Borders.</footer>
 </>;
}
export default App;
