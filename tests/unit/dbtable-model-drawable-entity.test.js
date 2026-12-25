// @vitest-environment jsdom
    describe('DBTableModelDrawableEntity test', function () {
        var sut;
        var entity;

        var ModelManagerPointer;

        // Load your module.
        beforeEach(function () {
            inject(function (DBTableModelDrawableEntity, ModelManager) {
            ModelManagerPointer = ModelManager;

            entity = {
                'name': 'STAFF',
                'columns': [
                    { 'name': 'column1' },
                    { 'name': 'column2' },
                    { 'name': 'column3' }
                ]
            };
            var opts = {logger: {
                info: function() {}
            }};

               sut = new DBTableModelDrawableEntity(d3, entity, opts);
            });
        });

        xit('', function () {

        });         

    });
