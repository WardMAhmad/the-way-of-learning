import React from 'react';
function Progress({completed,total}) {
 return <><p>{completed} / {total} lessons completed</p><div className="track"><div className="fill" style={{width: (completed*100/total)+'%'}} /></div></>;
}
export default Progress;
