/**
 * A utility service that make copies of objects and other usefull stuff
 *
 *
 */

export class ObjectUtilsService {
    /**
     *
     *
     */

    getHiddenObjectProperty(object: any, fieldName: any, defautValue?: any) {
        let ret = object[fieldName];

        if (!ret) {
            object[fieldName] = defautValue;

            ret = defautValue;
        }

        Object.defineProperty(object, fieldName, {
            enumerable: false,
            writable: true,
            configurable: true,
        });

        return ret;
    }

    setHiddenObjectProperty(object: any, fieldName: any, value: any) {
        const ret = object[fieldName];

        object[fieldName] = value;

        Object.defineProperty(object, fieldName, {
            enumerable: false,
            writable: true,
            configurable: true,
        });

        return ret;
    }
}

export const objectUtilsService = new ObjectUtilsService();
