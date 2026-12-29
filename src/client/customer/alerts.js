import { Store } from '../core/store.js';
import { trs } from '../core/i18n.js';
import * as TK from '../../shared/rules.js';
import * as UI from '../core/ui.js';
import { toast } from '../core/ui.js';
import * as SC from '../core/sound.js';

// Notices about a status change
const was = {};
if (!Store.ROLE)
  Store.on(() => {
    Store.orders()
      .filter(Store.mine)
      .forEach(o => {
        if (was[o.id] && was[o.id] !== o.status && !['new', 'cancelled'].includes(o.status)) {
          const m = `No. ${o.num}: ${trs(TK.STATUS[o.status])}`;
          toast(m);
          SC.ding();
        }
        was[o.id] = o.status;
      });
    UI.draw();
  });
