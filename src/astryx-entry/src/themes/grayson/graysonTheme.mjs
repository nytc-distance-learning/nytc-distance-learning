import {defineTheme} from '@astryxdesign/core/theme';
import {matchaTheme} from '@astryxdesign/theme-matcha/built';
export const graysonTheme=defineTheme({name:'grayson',extends:matchaTheme,components:{card:{base:{borderRadius:'var(--radius-card)',borderColor:'var(--color-learning-line)'},'variant:yellow':{backgroundColor:'var(--color-learning-lead)'}},section:{base:{borderRadius:'var(--radius-card)',backgroundColor:'var(--color-background-surface)'}},button:{base:{borderRadius:'var(--radius-element)'}},'text-input':{'size:lg':{minHeight:'var(--size-element-lg)'}}},tokens:{
 '--color-learning-line':['#d7dfd5','#d7dfd5'],'--color-learning-lead':['#fff0bd','#fff0bd'],'--radius-card':'1.25rem',
 '--text-display-3-size':'clamp(1.625rem,2.4vw,2.125rem)','--text-display-3-weight':700,'--text-heading-2-weight':700,
 '--color-accent':['#266574','#266574'],'--color-on-accent':['#ffffff','#ffffff'],
 '--color-text-primary':['#2e4850','#2e4850'],'--color-text-secondary':['#526764','#526764'],
 '--color-background-body':['#fffef9','#fffef9'],'--color-background-surface':['#fffef9','#fffef9'],'--color-background-card':['#fffef9','#fffef9'],
 '--color-border-control':['#839b97','#839b97'],'--color-text-error':['#a43742','#a43742'],
 '--font-family-body':'system-ui, sans-serif','--font-family-heading':'system-ui, sans-serif',
 '--font-family-code':'monospace','--size-element-lg':'3.25rem','--radius-element':'0.75rem'
}});
