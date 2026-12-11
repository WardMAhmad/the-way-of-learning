import React from 'react';
import { languages } from '../data.ts';
function Sidebar({language, page, onLanguage, onCultures}) {
 return <header><h1>The Way of Learning</h1><p className="side-label"><button className={page==='cultures' || page==='country' ? 'culture-selected' : 'culture-unselected'} onClick={onCultures}>LANGUAGES</button></p><nav>{languages.map((item,i) => <a key={i} href="#" className={language===i && page==='home'?'active':''} onClick={event=>{event.preventDefault();onLanguage(i);}}>{item.name}</a>)}</nav><p className="side-note">Learn at your own pace.</p></header>;
}
export default Sidebar;
