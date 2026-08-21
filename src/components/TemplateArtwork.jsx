import './TemplateArtwork.css';

export default function TemplateArtwork({ palette, name}) {
    return (
        <div className={`template-artwork-${palette}`}>
            <div className="art-browser">
        <div className="art-bar"><span /><span /><span /></div>
        <div className="art-page">
          <div className="art-nav"><b>{name.slice(0, 5).toUpperCase()}</b><i /><i /><button /></div>
          <div className="art-copy">
            <small>PREMIUM DIGITAL EXPERIENCE</small>
            <strong>{name.split(' ')[0]}<br />{name.split(' ').slice(1).join(' ')}</strong>
            <span />
          </div>
          <div className="art-grid"><i /><i /><i /></div>
        </div>
      </div>
      <div className="art-mobile">
        <div />
        <small>EHINOVA</small>
        <b>{name.split(' ')[0]}</b>
        <span />
        <span />
      </div>
        </div>
    );
}