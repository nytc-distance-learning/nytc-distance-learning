import {defineTheme} from '@astryxdesign/core/theme';
import {matchaTheme} from '@astryxdesign/theme-matcha/built';
export const graysonTheme=defineTheme({name:'grayson',extends:matchaTheme,components:{button:{base:{borderRadius:'var(--radius-element)'}},'text-input':{'size:lg':{minHeight:'var(--size-element-lg)'}}},tokens:{
 '--color-accent':['#266574','#266574'],'--color-on-accent':['#ffffff','#ffffff'],
 '--color-text-primary':['#2e4850','#2e4850'],'--color-text-secondary':['#526764','#526764'],
 '--color-background-body':['#fffef9','#fffef9'],'--color-background-surface':['#fffef9','#fffef9'],'--color-background-card':['#fffef9','#fffef9'],
 '--color-border-control':['#839b97','#839b97'],'--color-text-error':['#a43742','#a43742'],
 '--font-family-body':'system-ui, sans-serif','--font-family-heading':'system-ui, sans-serif',
 '--font-family-code':'monospace','--size-element-lg':'3.25rem','--radius-element':'0.75rem'
}});
