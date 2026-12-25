import { hide } from '../lib/objects';
import { LANGUAGE } from '../data/language';
import { objectUtilsService } from '../services/object-utils';
import * as _ from '../lib/collections';

/**
     *
     *  @parent is a parent classification
     *  @type is type of classification, shows if this classification is a subclass or instance
     *  @entity is an entity this classification is created from
     *  @displayName name which will be shown, if not supplied, @entity.name will be used as display name
     */

export class Classification {
    displayName: any;
    parent: any;
    type: any;
    entity: any;
    children: any;

    constructor(entity: any, parent: any, type: any, displayName: any) {
        if (!entity || typeof(entity) !== 'object') {
            throw 'Name must supply an entity classification created from. Got : ' + entity  + '.';
        }

        if (!parent || typeof(parent) !== 'object') {
            throw 'parent must be an object in a classification. Got : ' + typeof(parent);
        }

        this.displayName = displayName;
        this.parent = parent;
        this.type = type;
        this.entity = entity;
        this.children = [];
        entity.addClassification(this);
        hide(this, 'parent', 'entity');
    }

    getName() {
        return this.entity.name;
    }

    getDisplayName() {
        return this.displayName ? this.displayName : this.getEntity().name;
    }

    getEntity() {
        return objectUtilsService.getHiddenObjectProperty(this, 'entity');
    }

    getParent() {
        return objectUtilsService.getHiddenObjectProperty(this, 'parent');
    }

    setEntity(entity: any) {
        return objectUtilsService.setHiddenObjectProperty(this, 'entity', entity);
    }

    isInstance() {
        return this.type === LANGUAGE.ENTITY_CLASSIFICATION.INSTANCE;
    }

    isSubclass() {
        return this.type === LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
    }

    isComposite() {
        return this.type === LANGUAGE.ENTITY_CLASSIFICATION.COMPOSITE;
    }

    isEntityMySubclass(entity: any) {
        return _.find(this.children, (child: any) => {
                return child.getName() === entity.name && child.isSubclass();
        });
    }

    isEntityMyInstance(entity: any) {
        return _.find(this.children, (child: any) => {
                return child.getName() === entity.name && child.isInstance();
        });
    }

    fetchChildEntitiesExcep(except: any, type?: any) {
        type = type || LANGUAGE.ENTITY_CLASSIFICATION.SUBCLASS;
        var ret: any[] = [];

        _.forEach(this.children, (child: any) => {

            var entity = child.getEntity();

            if (entity !== except && child.type === type) {
                ret.push(entity);
            }
        });
        return ret;
    }
}
