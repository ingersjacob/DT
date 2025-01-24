(function () {
  'use strict';

  angular.module('customizerApp')
      .constant('IRREGULAR', {
        EN : {
          NOUNS : {
            'sheep' : 'sheep',
            'fish' : 'fish',
            'deer' : 'deer',
            'species' : 'species',
            'aircraft' : 'aircraft',
            'woman' : 'women',
            'man' : 'men',
            'child' : 'children',
            'tooth' : 'teeth',
            'foot' : 'feet',
            'person' : 'people',
            'leaf' : 'leaves',
            'mouse' : 'mice',
            'goose' : 'geese',
            'half' : 'halves',
            'knife' : 'knives',
            'wife' : 'wives',
            'life' : 'lives',
            'elf' : 'elves',
            'loaf' : 'loaves',
            'potato' : 'potatoes',
            'tomato' : 'tomatoes',
            'cactus' : 'cacti',
            'focus' : 'foci',
            'fungus' : 'fungi',
            'nucleus' : 'nuclei',
            'syllabus' : 'syllabi',
            'analysis' : 'analyses',
            'diagnosis' : 'diagnoses',
            'oasis' : 'oases',
            'thesis' : 'theses',
            'crisis' : 'crises',
            'phenomenon' : 'phenomena',
            'criterion' : 'criteria',
            'datum' : 'data'
          },
          VERBS : {
            'abash' : {todo : 'abash', nowdoes : 'abashes', yesterdaydid : 'abashed', hasdone : 'abashed', isdoing : 'abashing'},
            'abate' : {todo : 'abate', nowdoes : 'abates', yesterdaydid : 'abated', hasdone : 'abated', isdoing : 'abating'},
            'abide' : {todo : 'abide', nowdoes : 'abides', yesterdaydid : 'abode', hasdone : 'abode', isdoing : 'abiding'},
            'absorb' : {todo : 'absorb', nowdoes : 'absorbs', yesterdaydid : 'absorbed', hasdone : 'absorbed', isdoing : 'absorbing'},
            'accept' : {todo : 'accept', nowdoes : 'accepts', yesterdaydid : 'accepted', hasdone : 'accepted', isdoing : 'accepting'},
            'accompany' : {todo : 'accompany', nowdoes : 'accompanies', yesterdaydid : 'accompanied', hasdone : 'accompanied', isdoing : 'accompanying'},
            'ache' : {todo : 'ache', nowdoes : 'aches', yesterdaydid : 'ached', hasdone : 'ached', isdoing : 'aching'},
            'achieve' : {todo : 'achieve', nowdoes : 'achieves', yesterdaydid : 'achieved', hasdone : 'achieved', isdoing : 'achieving'},
            'acquire' : {todo : 'acquire', nowdoes : 'acquires', yesterdaydid : 'acquired', hasdone : 'acquired', isdoing : 'acquiring'},
            'act' : {todo : 'act', nowdoes : 'acts', yesterdaydid : 'acted', hasdone : 'acted', isdoing : 'acting'},
            'add' : {todo : 'add', nowdoes : 'adds', yesterdaydid : 'added', hasdone : 'added', isdoing : 'adding'},
            'address' : {todo : 'address', nowdoes : 'addresses', yesterdaydid : 'addressed', hasdone : 'addressed', isdoing : 'addressing'},
            'adjust' : {todo : 'adjust', nowdoes : 'adjusts', yesterdaydid : 'adjusted', hasdone : 'adjusted', isdoing : 'adjusting'},
            'admire' : {todo : 'admire', nowdoes : 'admires', yesterdaydid : 'admired', hasdone : 'admired', isdoing : 'admiring'},
            'admit' : {todo : 'admit', nowdoes : 'admits', yesterdaydid : 'admitted', hasdone : 'admitted', isdoing : 'admitting'},
            'advise' : {todo : 'advise', nowdoes : 'advises', yesterdaydid : 'advised', hasdone : 'advised', isdoing : 'advising'},
            'afford' : {todo : 'afford', nowdoes : 'affords', yesterdaydid : 'afforded', hasdone : 'afforded', isdoing : 'affording'},
            'agree' : {todo : 'agree', nowdoes : 'agrees', yesterdaydid : 'agreed', hasdone : 'agreed', isdoing : 'agreeing'},
            'alight' : {todo : 'alight', nowdoes : 'alights', yesterdaydid : 'alit', hasdone : 'alit', isdoing : 'alighting'},
            'allow' : {todo : 'allow', nowdoes : 'allows', yesterdaydid : 'allowed', hasdone : 'allowed', isdoing : 'allowing'},
            'animate' : {todo : 'animate', nowdoes : 'animates', yesterdaydid : 'animated', hasdone : 'animated', isdoing : 'animating'},
            'announce' : {todo : 'announce', nowdoes : 'announces', yesterdaydid : 'announced', hasdone : 'announced', isdoing : 'announcing'},
            'answer' : {todo : 'answer', nowdoes : 'answers', yesterdaydid : 'answered', hasdone : 'answered', isdoing : 'answering'},
            'apologize' : {todo : 'apologize', nowdoes : 'apologizes', yesterdaydid : 'apologized', hasdone : 'apologized', isdoing : 'apologizing'},
            'appear' : {todo : 'appear', nowdoes : 'appears', yesterdaydid : 'appeared', hasdone : 'appeared', isdoing : 'appearing'},
            'applaud' : {todo : 'applaud', nowdoes : 'applauds', yesterdaydid : 'applauded', hasdone : 'applauded', isdoing : 'applauding'},
            'apply' : {todo : 'apply', nowdoes : 'applies', yesterdaydid : 'applied', hasdone : 'applied', isdoing : 'applying'},
            'approach' : {todo : 'approach', nowdoes : 'approaches', yesterdaydid : 'approached', hasdone : 'approached', isdoing : 'approaching'},
            'approve' : {todo : 'approve', nowdoes : 'approves', yesterdaydid : 'approved', hasdone : 'approved', isdoing : 'approving'},
            'argue' : {todo : 'argue', nowdoes : 'argues', yesterdaydid : 'argued', hasdone : 'argued', isdoing : 'arguing'},
            'arise' : {todo : 'arise', nowdoes : 'arises', yesterdaydid : 'arose', hasdone : 'arisen', isdoing : 'arising'},
            'arrange' : {todo : 'arrange', nowdoes : 'arranges', yesterdaydid : 'arranged', hasdone : 'arranged', isdoing : 'arranging'},
            'arrest' : {todo : 'arrest', nowdoes : 'arrests', yesterdaydid : 'arrested', hasdone : 'arrested', isdoing : 'arresting'},
            'ask' : {todo : 'ask', nowdoes : 'asks', yesterdaydid : 'asked', hasdone : 'asked', isdoing : 'asking'},
            'assert' : {todo : 'assert', nowdoes : 'asserts', yesterdaydid : 'asserted', hasdone : 'asserted', isdoing : 'asserting'},
            'assort' : {todo : 'assort', nowdoes : 'assorts', yesterdaydid : 'assorted', hasdone : 'assorted', isdoing : 'assorting'},
            'astonish' : {todo : 'astonish', nowdoes : 'astonishes', yesterdaydid : 'astonished', hasdone : 'astonished', isdoing : 'astonishing'},
            'attack' : {todo : 'attack', nowdoes : 'attacks', yesterdaydid : 'attacked', hasdone : 'attacked', isdoing : 'attacking'},
            'attend' : {todo : 'attend', nowdoes : 'attends', yesterdaydid : 'attended', hasdone : 'attended', isdoing : 'attending'},
            'attract' : {todo : 'attract', nowdoes : 'attracts', yesterdaydid : 'attracted', hasdone : 'attracted', isdoing : 'attracting'},
            'audit' : {todo : 'audit', nowdoes : 'audits', yesterdaydid : 'audited', hasdone : 'audited', isdoing : 'auditing'},
            'avoid' : {todo : 'avoid', nowdoes : 'avoids', yesterdaydid : 'avoided', hasdone : 'avoided', isdoing : 'avoiding'},
            'awake' : {todo : 'awake', nowdoes : 'awakes', yesterdaydid : 'awoke', hasdone : 'awoken', isdoing : 'awaking'},
            'bang' : {todo : 'bang', nowdoes : 'bangs', yesterdaydid : 'banged', hasdone : 'banged', isdoing : 'banging'},
            'banish' : {todo : 'banish', nowdoes : 'banishes', yesterdaydid : 'banished', hasdone : 'banished', isdoing : 'banishing'},
            'bash' : {todo : 'bash', nowdoes : 'bashes', yesterdaydid : 'bashed', hasdone : 'bashed', isdoing : 'bashing'},
            'bat' : {todo : 'bat', nowdoes : 'bats', yesterdaydid : 'batted', hasdone : 'batted', isdoing : 'batting'},
            'be' : {todo : 'be', nowdoes : 'is', yesterdaydid : 'was', hasdone : 'been', isdoing : 'being'},
            'am' : {todo : 'am', nowdoes : 'is', yesterdaydid : 'was', hasdone : 'been', isdoing : 'being'},
            'are' : {todo : 'are', nowdoes : 'are', yesterdaydid : 'were', hasdone : 'been', isdoing : 'being'},
            'bear' : {todo : 'bear', nowdoes : 'bears', yesterdaydid : 'bore', hasdone : 'born', isdoing : 'bearing'},
            /*'bear' : {todo : 'bear', nowdoes : 'bears', yesterdaydid : 'bore', hasdone : 'borne', isdoing : 'bearing'},*/
            'beat' : {todo : 'beat', nowdoes : 'beats', yesterdaydid : 'beat', hasdone : 'beaten', isdoing : 'beating'},
            'beautify' : {todo : 'beautify', nowdoes : 'beautifies', yesterdaydid : 'beautified', hasdone : 'beautified', isdoing : 'beautifying'},
            'become' : {todo : 'become', nowdoes : 'becomes', yesterdaydid : 'became', hasdone : 'become', isdoing : 'becoming'},
            'befall' : {todo : 'befall', nowdoes : 'befalls', yesterdaydid : 'befell', hasdone : 'befallen', isdoing : 'befalling'},
            'beg' : {todo : 'beg', nowdoes : 'begs', yesterdaydid : 'begged', hasdone : 'begged', isdoing : 'begging'},
            'begin' : {todo : 'begin', nowdoes : 'begins', yesterdaydid : 'began', hasdone : 'begun', isdoing : 'beginning'},
            'behave' : {todo : 'behave', nowdoes : 'behaves', yesterdaydid : 'behaved', hasdone : 'behaved', isdoing : 'behaving'},
            'behold' : {todo : 'behold', nowdoes : 'beholds', yesterdaydid : 'beheld', hasdone : 'beheld', isdoing : 'beholding'},
            'believe' : {todo : 'believe', nowdoes : 'believes', yesterdaydid : 'believed', hasdone : 'believed', isdoing : 'believing'},
            'belong' : {todo : 'belong', nowdoes : 'belongs', yesterdaydid : 'belonged', hasdone : 'belonged', isdoing : 'belonging'},
            'bend' : {todo : 'bend', nowdoes : 'bends', yesterdaydid : 'bent', hasdone : 'bent', isdoing : 'bending'},
            'bereave' : {todo : 'bereave', nowdoes : 'bereaves', yesterdaydid : 'bereft', hasdone : 'bereft', isdoing : 'bereaving'},
            'beseech' : {todo : 'beseech', nowdoes : 'beseeches', yesterdaydid : 'besought', hasdone : 'besought', isdoing : 'beseeching'},
            'bet' : {todo : 'bet', nowdoes : 'bets', yesterdaydid : 'bet', hasdone : 'bet', isdoing : 'betting'},
            'betray' : {todo : 'betray', nowdoes : 'betrays', yesterdaydid : 'betrayed', hasdone : 'betrayed', isdoing : 'betraying'},
            'bid' : {todo : 'bid', nowdoes : 'bids', yesterdaydid : 'bade', hasdone : 'bidden', isdoing : 'bidding'},
            /*'bid' : {todo : 'bid', nowdoes : 'bids', yesterdaydid : 'bid', hasdone : 'bid', isdoing : 'bidding'},*/
            'bind' : {todo : 'bind', nowdoes : 'binds', yesterdaydid : 'bound', hasdone : 'bound', isdoing : 'binding'},
            'bite' : {todo : 'bite', nowdoes : 'bites', yesterdaydid : 'bit', hasdone : 'bitten', isdoing : 'biting'},
            'bleed' : {todo : 'bleed', nowdoes : 'bleeds', yesterdaydid : 'bled', hasdone : 'bled', isdoing : 'bleeding'},
            'bless' : {todo : 'bless', nowdoes : 'blesses', yesterdaydid : 'blessed', hasdone : 'blessed', isdoing : 'blessing'},
            'blossom' : {todo : 'blossom', nowdoes : 'blossoms', yesterdaydid : 'blossomed', hasdone : 'blossomed', isdoing : 'blossoming'},
            'blow' : {todo : 'blow', nowdoes : 'blows', yesterdaydid : 'blew', hasdone : 'blown', isdoing : 'blowing'},
            'blur' : {todo : 'blur', nowdoes : 'blurs', yesterdaydid : 'blurred', hasdone : 'blurred', isdoing : 'blurring'},
            'blush' : {todo : 'blush', nowdoes : 'blushes', yesterdaydid : 'blushed', hasdone : 'blushed', isdoing : 'blushing'},
            'board' : {todo : 'board', nowdoes : 'boards', yesterdaydid : 'boarded', hasdone : 'boarded', isdoing : 'boarding'},
            'boast' : {todo : 'boast', nowdoes : 'boasts', yesterdaydid : 'boasted', hasdone : 'boasted', isdoing : 'boasting'},
            'boil' : {todo : 'boil', nowdoes : 'boils', yesterdaydid : 'boiled', hasdone : 'boiled', isdoing : 'boiling'},
            'bow' : {todo : 'bow', nowdoes : 'bows', yesterdaydid : 'bowed', hasdone : 'bowed', isdoing : 'bowing'},
            'box' : {todo : 'box', nowdoes : 'boxes', yesterdaydid : 'boxed', hasdone : 'boxed', isdoing : 'boxing'},
            'bray' : {todo : 'bray', nowdoes : 'brays', yesterdaydid : 'brayed', hasdone : 'brayed', isdoing : 'braying'},
            'break' : {todo : 'break', nowdoes : 'breaks', yesterdaydid : 'broke', hasdone : 'broken', isdoing : 'breaking'},
            'breathe' : {todo : 'breathe', nowdoes : 'breathes', yesterdaydid : 'breathed', hasdone : 'breathed', isdoing : 'breathing'},
            'breed' : {todo : 'breed', nowdoes : 'breeds', yesterdaydid : 'bred', hasdone : 'bred', isdoing : 'breeding'},
            'bring' : {todo : 'bring', nowdoes : 'brings', yesterdaydid : 'brought', hasdone : 'brought', isdoing : 'bringing'},
            'broadcast' : {todo : 'broadcast', nowdoes : 'broadcasts', yesterdaydid : 'broadcast', hasdone : 'broadcast', isdoing : 'broadcasting'},
            'brush' : {todo : 'brush', nowdoes : 'brushes', yesterdaydid : 'brushed', hasdone : 'brushed', isdoing : 'brushing'},
            'build' : {todo : 'build', nowdoes : 'builds', yesterdaydid : 'built', hasdone : 'built', isdoing : 'building'},
            'burn' : {todo : 'burn', nowdoes : 'burns', yesterdaydid : 'burnt', hasdone : 'burnt', isdoing : 'burning'},
            'burst' : {todo : 'burst', nowdoes : 'bursts', yesterdaydid : 'burst', hasdone : 'burst', isdoing : 'bursting'},
            'bury' : {todo : 'bury', nowdoes : 'buries', yesterdaydid : 'buried', hasdone : 'buried', isdoing : 'burying'},
            'bust' : {todo : 'bust', nowdoes : 'busts', yesterdaydid : 'bust', hasdone : 'bust', isdoing : 'busting'},
            'buy' : {todo : 'buy', nowdoes : 'buys', yesterdaydid : 'bought', hasdone : 'bought', isdoing : 'buying'},
            'buzz' : {todo : 'buzz', nowdoes : 'buzzes', yesterdaydid : 'buzzed', hasdone : 'buzzed', isdoing : 'buzzing'},
            'calculate' : {todo : 'calculate', nowdoes : 'calculates', yesterdaydid : 'calculated', hasdone : 'calculated', isdoing : 'calculating'},
            'call' : {todo : 'call', nowdoes : 'calls', yesterdaydid : 'called', hasdone : 'called', isdoing : 'calling'},
            'canvass' : {todo : 'canvass', nowdoes : 'canvasses', yesterdaydid : 'canvassed', hasdone : 'canvassed', isdoing : 'canvassing'},
            'capture' : {todo : 'capture', nowdoes : 'captures', yesterdaydid : 'captured', hasdone : 'captured', isdoing : 'capturing'},
            'caress' : {todo : 'caress', nowdoes : 'caresses', yesterdaydid : 'caressed', hasdone : 'caressed', isdoing : 'caressing'},
            'carry' : {todo : 'carry', nowdoes : 'carries', yesterdaydid : 'carried', hasdone : 'carried', isdoing : 'carrying'},
            'carve' : {todo : 'carve', nowdoes : 'carves', yesterdaydid : 'carved', hasdone : 'carved', isdoing : 'carving'},
            'cash' : {todo : 'cash', nowdoes : 'cashes', yesterdaydid : 'cashed', hasdone : 'cashed', isdoing : 'cashing'},
            'cast' : {todo : 'cast', nowdoes : 'casts', yesterdaydid : 'cast', hasdone : 'cast', isdoing : 'casting'},
            'catch' : {todo : 'catch', nowdoes : 'catches', yesterdaydid : 'caught', hasdone : 'caught', isdoing : 'catching'},
            'cause' : {todo : 'cause', nowdoes : 'causes', yesterdaydid : 'caused', hasdone : 'caused', isdoing : 'causing'},
            'cease' : {todo : 'cease', nowdoes : 'ceases', yesterdaydid : 'ceased', hasdone : 'ceased', isdoing : 'ceasing'},
            'celebrate' : {todo : 'celebrate', nowdoes : 'celebrates', yesterdaydid : 'celebrated', hasdone : 'celebrated', isdoing : 'celebrating'},
            'challenge' : {todo : 'challenge', nowdoes : 'challenges', yesterdaydid : 'challenged', hasdone : 'challenged', isdoing : 'challenging'},
            'change' : {todo : 'change', nowdoes : 'changes', yesterdaydid : 'changed', hasdone : 'changed', isdoing : 'changing'},
            'charge' : {todo : 'charge', nowdoes : 'charges', yesterdaydid : 'charged', hasdone : 'charged', isdoing : 'charging'},
            'chase' : {todo : 'chase', nowdoes : 'chases', yesterdaydid : 'chased', hasdone : 'chased', isdoing : 'chasing'},
            'chat' : {todo : 'chat', nowdoes : 'chats', yesterdaydid : 'chatted', hasdone : 'chatted', isdoing : 'chatting'},
            'check' : {todo : 'check', nowdoes : 'checks', yesterdaydid : 'checked', hasdone : 'checked', isdoing : 'checking'},
            'cheer' : {todo : 'cheer', nowdoes : 'cheers', yesterdaydid : 'cheered', hasdone : 'cheered', isdoing : 'cheering'},
            'chew' : {todo : 'chew', nowdoes : 'chews', yesterdaydid : 'chewed', hasdone : 'chewed', isdoing : 'chewing'},
            'chide' : {todo : 'chide', nowdoes : 'chides', yesterdaydid : 'chid', hasdone : 'chid/chidden', isdoing : 'chiding'},
            'chip' : {todo : 'chip', nowdoes : 'chips', yesterdaydid : 'chipped', hasdone : 'chipped', isdoing : 'chipping'},
            'choke' : {todo : 'choke', nowdoes : 'chokes', yesterdaydid : 'choked', hasdone : 'choked', isdoing : 'choking'},
            'choose' : {todo : 'choose', nowdoes : 'chooses', yesterdaydid : 'chose', hasdone : 'chosen', isdoing : 'choosing'},
            'classify' : {todo : 'classify', nowdoes : 'classifies', yesterdaydid : 'classified', hasdone : 'classified', isdoing : 'classifying'},
            'clean' : {todo : 'clean', nowdoes : 'cleans', yesterdaydid : 'cleaned', hasdone : 'cleaned', isdoing : 'cleaning'},
            'cleave' : {todo : 'cleave', nowdoes : 'cleaves', yesterdaydid : 'clove/cleft', hasdone : 'cloven/cleft', isdoing : 'cleaving'},
            'click' : {todo : 'click', nowdoes : 'clicks', yesterdaydid : 'clicked', hasdone : 'clicked', isdoing : 'clicking'},
            'climb' : {todo : 'climb', nowdoes : 'climbs', yesterdaydid : 'climbed', hasdone : 'climbed', isdoing : 'climbing'},
            'cling' : {todo : 'cling', nowdoes : 'clings', yesterdaydid : 'clung', hasdone : 'clung', isdoing : 'clinging'},
            'close' : {todo : 'close', nowdoes : 'closes', yesterdaydid : 'closed', hasdone : 'closed', isdoing : 'closing'},
            'clothe' : {todo : 'clothe', nowdoes : 'clothes', yesterdaydid : 'clad', hasdone : 'clad', isdoing : 'clothing'},
            'clutch' : {todo : 'clutch', nowdoes : 'clutches', yesterdaydid : 'clutched', hasdone : 'clutched', isdoing : 'clutching'},
            'collapse' : {todo : 'collapse', nowdoes : 'collapses', yesterdaydid : 'collapsed', hasdone : 'collapsed', isdoing : 'collapsing'},
            'collect' : {todo : 'collect', nowdoes : 'collects', yesterdaydid : 'collected', hasdone : 'collected', isdoing : 'collecting'},
            'colour' : {todo : 'colour', nowdoes : 'colours', yesterdaydid : 'coloured', hasdone : 'coloured', isdoing : 'colouring'},
            'come' : {todo : 'come', nowdoes : 'comes', yesterdaydid : 'came', hasdone : 'come', isdoing : 'coming'},
            'comment' : {todo : 'comment', nowdoes : 'comments', yesterdaydid : 'commented', hasdone : 'commented', isdoing : 'commenting'},
            'compare' : {todo : 'compare', nowdoes : 'compares', yesterdaydid : 'compared', hasdone : 'compared', isdoing : 'comparing'},
            'compel' : {todo : 'compel', nowdoes : 'compels', yesterdaydid : 'compelled', hasdone : 'compelled', isdoing : 'compelling'},
            'compete' : {todo : 'compete', nowdoes : 'competes', yesterdaydid : 'competed', hasdone : 'competed', isdoing : 'competing'},
            'complain' : {todo : 'complain', nowdoes : 'complains', yesterdaydid : 'complained', hasdone : 'complained', isdoing : 'complaining'},
            'complete' : {todo : 'complete', nowdoes : 'completes', yesterdaydid : 'completed', hasdone : 'completed', isdoing : 'completing'},
            'conclude' : {todo : 'conclude', nowdoes : 'concludes', yesterdaydid : 'concluded', hasdone : 'concluded', isdoing : 'concluding'},
            'conduct' : {todo : 'conduct', nowdoes : 'conducts', yesterdaydid : 'conducted', hasdone : 'conducted', isdoing : 'conducting'},
            'confess' : {todo : 'confess', nowdoes : 'confesses', yesterdaydid : 'confessed', hasdone : 'confessed', isdoing : 'confessing'},
            'confine' : {todo : 'confine', nowdoes : 'confines', yesterdaydid : 'confined', hasdone : 'confined', isdoing : 'confining'},
            'confiscate' : {todo : 'confiscate', nowdoes : 'confiscates', yesterdaydid : 'confiscated', hasdone : 'confiscated', isdoing : 'confiscating'},
            'confuse' : {todo : 'confuse', nowdoes : 'confuses', yesterdaydid : 'confused', hasdone : 'confused', isdoing : 'confusing'},
            'congratulate' : {
              todo : 'congratulate',
              nowdoes : 'congratulates',
              yesterdaydid : 'congratulated',
              hasdone : 'congratulated',
              isdoing : 'congratulating'
            },
            'connect' : {todo : 'connect', nowdoes : 'connects', yesterdaydid : 'connected', hasdone : 'connected', isdoing : 'connecting'},
            'connote' : {todo : 'connote', nowdoes : 'connotes', yesterdaydid : 'connoted', hasdone : 'connoted', isdoing : 'connoting'},
            'conquer' : {todo : 'conquer', nowdoes : 'conquers', yesterdaydid : 'conquered', hasdone : 'conquered', isdoing : 'conquering'},
            'consecrate' : {todo : 'consecrate', nowdoes : 'consecrates', yesterdaydid : 'consecrated', hasdone : 'consecrated', isdoing : 'consecrating'},
            'consent' : {todo : 'consent', nowdoes : 'consents', yesterdaydid : 'consented', hasdone : 'consented', isdoing : 'consenting'},
            'conserve' : {todo : 'conserve', nowdoes : 'conserves', yesterdaydid : 'conserved', hasdone : 'conserved', isdoing : 'conserving'},
            'consider' : {todo : 'consider', nowdoes : 'considers', yesterdaydid : 'considered', hasdone : 'considered', isdoing : 'considering'},
            'consign' : {todo : 'consign', nowdoes : 'consigns', yesterdaydid : 'consigned', hasdone : 'consigned', isdoing : 'consigning'},
            'consist' : {todo : 'consist', nowdoes : 'consists', yesterdaydid : 'consisted', hasdone : 'consisted', isdoing : 'consisting'},
            'console' : {todo : 'console', nowdoes : 'consoles', yesterdaydid : 'consoled', hasdone : 'consoled', isdoing : 'consoling'},
            'consort' : {todo : 'consort', nowdoes : 'consorts', yesterdaydid : 'consorted', hasdone : 'consorted', isdoing : 'consorting'},
            'conspire' : {todo : 'conspire', nowdoes : 'conspires', yesterdaydid : 'conspired', hasdone : 'conspired', isdoing : 'conspiring'},
            'constitute' : {todo : 'constitute', nowdoes : 'constitutes', yesterdaydid : 'constituted', hasdone : 'constituted', isdoing : 'constituting'},
            'constrain' : {todo : 'constrain', nowdoes : 'constrains', yesterdaydid : 'constrained', hasdone : 'constrained', isdoing : 'constraining'},
            'construct' : {todo : 'construct', nowdoes : 'constructs', yesterdaydid : 'constructed', hasdone : 'constructed', isdoing : 'constructing'},
            'construe' : {todo : 'construe', nowdoes : 'construes', yesterdaydid : 'construed', hasdone : 'construed', isdoing : 'construing'},
            'consult' : {todo : 'consult', nowdoes : 'consults', yesterdaydid : 'consulted', hasdone : 'consulted', isdoing : 'consulting'},
            'contain' : {todo : 'contain', nowdoes : 'contains', yesterdaydid : 'contained', hasdone : 'contained', isdoing : 'containing'},
            'contemn' : {todo : 'contemn', nowdoes : 'contemns', yesterdaydid : 'contemned', hasdone : 'contemned', isdoing : 'contemning'},
            'contend' : {todo : 'contend', nowdoes : 'contends', yesterdaydid : 'contended', hasdone : 'contended', isdoing : 'contending'},
            'contest' : {todo : 'contest', nowdoes : 'contests', yesterdaydid : 'contested', hasdone : 'contested', isdoing : 'contesting'},
            'continue' : {todo : 'continue', nowdoes : 'continues', yesterdaydid : 'continued', hasdone : 'continued', isdoing : 'continuing'},
            'contract' : {todo : 'contract', nowdoes : 'contracts', yesterdaydid : 'contracted', hasdone : 'contracted', isdoing : 'contracting'},
            'contradict' : {todo : 'contradict', nowdoes : 'contradicts', yesterdaydid : 'contradicted', hasdone : 'contradicted', isdoing : 'contradicting'},
            'contrast' : {todo : 'contrast', nowdoes : 'contrasts', yesterdaydid : 'contrasted', hasdone : 'contrasted', isdoing : 'contrasting'},
            'contribute' : {todo : 'contribute', nowdoes : 'contributes', yesterdaydid : 'contributed', hasdone : 'contributed', isdoing : 'contributing'},
            'contrive' : {todo : 'contrive', nowdoes : 'contrives', yesterdaydid : 'contrived', hasdone : 'contrived', isdoing : 'contriving'},
            'control' : {todo : 'control', nowdoes : 'controls', yesterdaydid : 'controlled', hasdone : 'controlled', isdoing : 'controlling'},
            'convene' : {todo : 'convene', nowdoes : 'convenes', yesterdaydid : 'convened', hasdone : 'convened', isdoing : 'convening'},
            'converge' : {todo : 'converge', nowdoes : 'converges', yesterdaydid : 'converged', hasdone : 'converged', isdoing : 'converging'},
            'converse' : {todo : 'converse', nowdoes : 'converses', yesterdaydid : 'conversed', hasdone : 'conversed', isdoing : 'conversing'},
            'convert' : {todo : 'convert', nowdoes : 'converts', yesterdaydid : 'converted', hasdone : 'converted', isdoing : 'converting'},
            'convey' : {todo : 'convey', nowdoes : 'conveys', yesterdaydid : 'conveyed', hasdone : 'conveyed', isdoing : 'conveying'},
            'convict' : {todo : 'convict', nowdoes : 'convicts', yesterdaydid : 'convicted', hasdone : 'convicted', isdoing : 'convicting'},
            'convince' : {todo : 'convince', nowdoes : 'convinces', yesterdaydid : 'convinced', hasdone : 'convinced', isdoing : 'convincing'},
            'coo' : {todo : 'coo', nowdoes : 'coos', yesterdaydid : 'cooed', hasdone : 'cooed', isdoing : 'cooing'},
            'cook' : {todo : 'cook', nowdoes : 'cooks', yesterdaydid : 'cooked', hasdone : 'cooked', isdoing : 'cooking'},
            'cool' : {todo : 'cool', nowdoes : 'cools', yesterdaydid : 'cooled', hasdone : 'cooled', isdoing : 'cooling'},
            'co-operate' : {todo : 'co-operate', nowdoes : 'co-operates', yesterdaydid : 'co-operated', hasdone : 'co-operated', isdoing : 'co-operating'},
            'cope' : {todo : 'cope', nowdoes : 'copes', yesterdaydid : 'coped', hasdone : 'cope', isdoing : 'coping'},
            'copy' : {todo : 'copy', nowdoes : 'copies', yesterdaydid : 'copied', hasdone : 'copied', isdoing : 'copying'},
            'correct' : {todo : 'correct', nowdoes : 'corrects', yesterdaydid : 'corrected', hasdone : 'corrected', isdoing : 'correcting'},
            'correspond' : {todo : 'correspond', nowdoes : 'corresponds', yesterdaydid : 'corresponded', hasdone : 'corresponded', isdoing : 'corresponding'},
            'corrode' : {todo : 'corrode', nowdoes : 'corrodes', yesterdaydid : 'corroded', hasdone : 'corroded', isdoing : 'corroding'},
            'corrupt' : {todo : 'corrupt', nowdoes : 'corrupts', yesterdaydid : 'corrupted', hasdone : 'corrupted', isdoing : 'corrupting'},
            'cost' : {todo : 'cost', nowdoes : 'costs', yesterdaydid : 'cost', hasdone : 'cost', isdoing : 'costing'},
            'cough' : {todo : 'cough', nowdoes : 'coughs', yesterdaydid : 'coughed', hasdone : 'coughed', isdoing : 'coughing'},
            'counsel' : {todo : 'counsel', nowdoes : 'counsels', yesterdaydid : 'counselled', hasdone : 'counselled', isdoing : 'counselling'},
            'count' : {todo : 'count', nowdoes : 'counts', yesterdaydid : 'counted', hasdone : 'counted', isdoing : 'counting'},
            'course' : {todo : 'course', nowdoes : 'courses', yesterdaydid : 'coursed', hasdone : 'coursed', isdoing : 'coursing'},
            'cover' : {todo : 'cover', nowdoes : 'covers', yesterdaydid : 'covered', hasdone : 'covered', isdoing : 'covering'},
            'cower' : {todo : 'cower', nowdoes : 'cowers', yesterdaydid : 'cowered', hasdone : 'cowered', isdoing : 'cowering'},
            'crack' : {todo : 'crack', nowdoes : 'cracks', yesterdaydid : 'cracked', hasdone : 'cracked', isdoing : 'cracking'},
            'crackle' : {todo : 'crackle', nowdoes : 'crackles', yesterdaydid : 'crackled', hasdone : 'crackled', isdoing : 'crackling'},
            'crash' : {todo : 'crash', nowdoes : 'crashes', yesterdaydid : 'crashed', hasdone : 'crashed', isdoing : 'crashing'},
            'crave' : {todo : 'crave', nowdoes : 'craves', yesterdaydid : 'craved', hasdone : 'craved', isdoing : 'craving'},
            'create' : {todo : 'create', nowdoes : 'creates', yesterdaydid : 'created', hasdone : 'created', isdoing : 'creating'},
            'creep' : {todo : 'creep', nowdoes : 'creeps', yesterdaydid : 'crept', hasdone : 'crept', isdoing : 'creeping'},
            'crib' : {todo : 'crib', nowdoes : 'cribs', yesterdaydid : 'cribbed', hasdone : 'cribbed', isdoing : 'cribbing'},
            'cross' : {todo : 'cross', nowdoes : 'crosses', yesterdaydid : 'crossed', hasdone : 'crossed', isdoing : 'crossing'},
            'crowd' : {todo : 'crowd', nowdoes : 'crowds', yesterdaydid : 'crowded', hasdone : 'crowded', isdoing : 'crowding'},
            'crush' : {todo : 'crush', nowdoes : 'crushes', yesterdaydid : 'crushed', hasdone : 'crushed', isdoing : 'crushing'},
            'cry' : {todo : 'cry', nowdoes : 'cries', yesterdaydid : 'cried', hasdone : 'cried', isdoing : 'crying'},
            'curb' : {todo : 'curb', nowdoes : 'curbs', yesterdaydid : 'curbed', hasdone : 'curbed', isdoing : 'curbing'},
            'cure' : {todo : 'cure', nowdoes : 'cures', yesterdaydid : 'cured', hasdone : 'cured', isdoing : 'curing'},
            'curve' : {todo : 'curve', nowdoes : 'curves', yesterdaydid : 'curved', hasdone : 'curved', isdoing : 'curving'},
            'cut' : {todo : 'cut', nowdoes : 'cuts', yesterdaydid : 'cut', hasdone : 'cut', isdoing : 'cutting'},
            'cycle' : {todo : 'cycle', nowdoes : 'cycles', yesterdaydid : 'cycled', hasdone : 'cycled', isdoing : 'cycling'},
            'damage' : {todo : 'damage', nowdoes : 'damages', yesterdaydid : 'damaged', hasdone : 'damaged', isdoing : 'damaging'},
            'damp' : {todo : 'damp', nowdoes : 'damps', yesterdaydid : 'damped', hasdone : 'damped', isdoing : 'damping'},
            'dance' : {todo : 'dance', nowdoes : 'dances', yesterdaydid : 'danced', hasdone : 'danced', isdoing : 'dancing'},
            'dare' : {todo : 'dare', nowdoes : 'dares', yesterdaydid : 'dared', hasdone : 'dared', isdoing : 'daring'},
            'dash' : {todo : 'dash', nowdoes : 'dashes', yesterdaydid : 'dashed', hasdone : 'dashed', isdoing : 'dashing'},
            'dazzle' : {todo : 'dazzle', nowdoes : 'dazzles', yesterdaydid : 'dazzled', hasdone : 'dazzled', isdoing : 'dazzling'},
            'deal' : {todo : 'deal', nowdoes : 'deals', yesterdaydid : 'dealt', hasdone : 'dealt', isdoing : 'dealing'},
            'decay' : {todo : 'decay', nowdoes : 'decays', yesterdaydid : 'decayed', hasdone : 'decayed', isdoing : 'decaying'},
            'decide' : {todo : 'decide', nowdoes : 'decides', yesterdaydid : 'decided', hasdone : 'decided', isdoing : 'deciding'},
            'declare' : {todo : 'declare', nowdoes : 'declares', yesterdaydid : 'declared', hasdone : 'declared', isdoing : 'declaring'},
            'decorate' : {todo : 'decorate', nowdoes : 'decorates', yesterdaydid : 'decorated', hasdone : 'decorated', isdoing : 'decorating'},
            'decrease' : {todo : 'decrease', nowdoes : 'decreases', yesterdaydid : 'decreased', hasdone : 'decreased', isdoing : 'decreasing'},
            'dedicate' : {todo : 'dedicate', nowdoes : 'dedicates', yesterdaydid : 'dedicated', hasdone : 'dedicated', isdoing : 'dedicating'},
            'delay' : {todo : 'delay', nowdoes : 'delays', yesterdaydid : 'delayed', hasdone : 'delayed', isdoing : 'delaying'},
            'delete' : {todo : 'delete', nowdoes : 'deletes', yesterdaydid : 'deleted', hasdone : 'deleted', isdoing : 'deleting'},
            'deny' : {todo : 'deny', nowdoes : 'denies', yesterdaydid : 'denied', hasdone : 'denied', isdoing : 'denying'},
            'depend' : {todo : 'depend', nowdoes : 'depends', yesterdaydid : 'depended', hasdone : 'depended', isdoing : 'depending'},
            'deprive' : {todo : 'deprive', nowdoes : 'deprives', yesterdaydid : 'deprived', hasdone : 'deprived', isdoing : 'depriving'},
            'derive' : {todo : 'derive', nowdoes : 'derives', yesterdaydid : 'derived', hasdone : 'derived', isdoing : 'deriving'},
            'describe' : {todo : 'describe', nowdoes : 'describes', yesterdaydid : 'described', hasdone : 'described', isdoing : 'describing'},
            'desire' : {todo : 'desire', nowdoes : 'desires', yesterdaydid : 'desired', hasdone : 'desired', isdoing : 'desiring'},
            'destroy' : {todo : 'destroy', nowdoes : 'destroys', yesterdaydid : 'destroyed', hasdone : 'destroyed', isdoing : 'destroying'},
            'detach' : {todo : 'detach', nowdoes : 'detaches', yesterdaydid : 'detached', hasdone : 'detached', isdoing : 'detaching'},
            'detect' : {todo : 'detect', nowdoes : 'detects', yesterdaydid : 'detected', hasdone : 'detected', isdoing : 'detecting'},
            'determine' : {todo : 'determine', nowdoes : 'determines', yesterdaydid : 'determined', hasdone : 'determined', isdoing : 'determining'},
            'develop' : {todo : 'develop', nowdoes : 'develops', yesterdaydid : 'developed', hasdone : 'developed', isdoing : 'developing'},
            'die' : {todo : 'die', nowdoes : 'dies', yesterdaydid : 'died', hasdone : 'died', isdoing : 'dying'},
            'differ' : {todo : 'differ', nowdoes : 'differs', yesterdaydid : 'differed', hasdone : 'differed', isdoing : 'differing'},
            'dig' : {todo : 'dig', nowdoes : 'digs', yesterdaydid : 'dug', hasdone : 'dug', isdoing : 'digging'},
            'digest' : {todo : 'digest', nowdoes : 'digests', yesterdaydid : 'digested', hasdone : 'digested', isdoing : 'digesting'},
            'dim' : {todo : 'dim', nowdoes : 'dims', yesterdaydid : 'dimmed', hasdone : 'dimmed', isdoing : 'dimming'},
            'diminish' : {todo : 'diminish', nowdoes : 'diminishes', yesterdaydid : 'diminished', hasdone : 'diminished', isdoing : 'diminishing'},
            'dine' : {todo : 'dine', nowdoes : 'dines', yesterdaydid : 'dined', hasdone : 'dined', isdoing : 'dining'},
            'dip' : {todo : 'dip', nowdoes : 'dips', yesterdaydid : 'dipped', hasdone : 'dipped', isdoing : 'dipping'},
            'direct' : {todo : 'direct', nowdoes : 'directs', yesterdaydid : 'directed', hasdone : 'directed', isdoing : 'directing'},
            'disappear' : {todo : 'disappear', nowdoes : 'disappears', yesterdaydid : 'disappeared', hasdone : 'disappeared', isdoing : 'disappearing'},
            'discover' : {todo : 'discover', nowdoes : 'discovers', yesterdaydid : 'discovered', hasdone : 'discovered', isdoing : 'discovering'},
            'discuss' : {todo : 'discuss', nowdoes : 'discusses', yesterdaydid : 'discussed', hasdone : 'discussed', isdoing : 'discussing'},
            'disobey' : {todo : 'disobey', nowdoes : 'disobeys', yesterdaydid : 'disobeyed', hasdone : 'disobeyed', isdoing : 'disobeying'},
            'display' : {todo : 'display', nowdoes : 'displays', yesterdaydid : 'displayed', hasdone : 'displayed', isdoing : 'displaying'},
            'dispose' : {todo : 'dispose', nowdoes : 'disposes', yesterdaydid : 'disposed', hasdone : 'disposed', isdoing : 'disposing'},
            'distribute' : {todo : 'distribute', nowdoes : 'distributes', yesterdaydid : 'distributed', hasdone : 'distributed', isdoing : 'distributing'},
            'disturb' : {todo : 'disturb', nowdoes : 'disturbs', yesterdaydid : 'disturbed', hasdone : 'disturbed', isdoing : 'disturbing'},
            'disuse' : {todo : 'disuse', nowdoes : 'disuses', yesterdaydid : 'disused', hasdone : 'disused', isdoing : 'disusing'},
            'dive' : {todo : 'dive', nowdoes : 'dives', yesterdaydid : 'dived', hasdone : 'dived', isdoing : 'diving'},
            'divide' : {todo : 'divide', nowdoes : 'divides', yesterdaydid : 'divided', hasdone : 'divided', isdoing : 'dividing'},
            'do' : {todo : 'do', nowdoes : 'does', yesterdaydid : 'did', hasdone : 'done', isdoing : 'doing'},
            'donate' : {todo : 'donate', nowdoes : 'donates', yesterdaydid : 'donated', hasdone : 'donated', isdoing : 'donating'},
            'download' : {todo : 'download', nowdoes : 'downloads', yesterdaydid : 'downloaded', hasdone : 'downloaded', isdoing : 'downloading'},
            'drag' : {todo : 'drag', nowdoes : 'drags', yesterdaydid : 'dragged', hasdone : 'dragged', isdoing : 'dragging'},
            'draw' : {todo : 'draw', nowdoes : 'draws', yesterdaydid : 'drew', hasdone : 'drawn', isdoing : 'drawing'},
            'dream' : {todo : 'dream', nowdoes : 'dreams', yesterdaydid : 'dreamt', hasdone : 'dreamt', isdoing : 'dreaming'},
            'dress' : {todo : 'dress', nowdoes : 'dresses', yesterdaydid : 'dressed', hasdone : 'dressed', isdoing : 'dressing'},
            'drill' : {todo : 'drill', nowdoes : 'drills', yesterdaydid : 'drilled', hasdone : 'drilled', isdoing : 'drilling'},
            'drink' : {todo : 'drink', nowdoes : 'drinks', yesterdaydid : 'drank', hasdone : 'drunk', isdoing : 'drinking'},
            'drive' : {todo : 'drive', nowdoes : 'drives', yesterdaydid : 'drove', hasdone : 'driven', isdoing : 'driving'},
            'drop' : {todo : 'drop', nowdoes : 'drops', yesterdaydid : 'dropped', hasdone : 'dropped', isdoing : 'dropping'},
            'dry' : {todo : 'dry', nowdoes : 'dries', yesterdaydid : 'dried', hasdone : 'dried', isdoing : 'drying'},
            'dump' : {todo : 'dump', nowdoes : 'dumps', yesterdaydid : 'dumped', hasdone : 'dumped', isdoing : 'dumping'},
            'dwell' : {todo : 'dwell', nowdoes : 'dwells', yesterdaydid : 'dwelt', hasdone : 'dwelt', isdoing : 'dwelling'},
            'dye' : {todo : 'dye', nowdoes : 'dyes', yesterdaydid : 'dyed', hasdone : 'dyed', isdoing : 'dyeing'},
            'earn' : {todo : 'earn', nowdoes : 'earns', yesterdaydid : 'earned', hasdone : 'earned', isdoing : 'earning'},
            'eat' : {todo : 'eat', nowdoes : 'eats', yesterdaydid : 'ate', hasdone : 'eaten', isdoing : 'eating'},
            'educate' : {todo : 'educate', nowdoes : 'educates', yesterdaydid : 'educated', hasdone : 'educated', isdoing : 'educating'},
            'empower' : {todo : 'empower', nowdoes : 'empowers', yesterdaydid : 'empowered', hasdone : 'empowered', isdoing : 'empowering'},
            'empty' : {todo : 'empty', nowdoes : 'empties', yesterdaydid : 'emptied', hasdone : 'emptied', isdoing : 'emptying'},
            'encircle' : {todo : 'encircle', nowdoes : 'encircles', yesterdaydid : 'encircled', hasdone : 'encircled', isdoing : 'encircling'},
            'encourage' : {todo : 'encourage', nowdoes : 'encourages', yesterdaydid : 'encouraged', hasdone : 'encouraged', isdoing : 'encouraging'},
            'encroach' : {todo : 'encroach', nowdoes : 'encroaches', yesterdaydid : 'encroached', hasdone : 'encroached', isdoing : 'encroaching'},
            'endanger' : {todo : 'endanger', nowdoes : 'endangers', yesterdaydid : 'endangered', hasdone : 'endangered', isdoing : 'entangling'},
            'endorse' : {todo : 'endorse', nowdoes : 'endorses', yesterdaydid : 'endorsed', hasdone : 'endorsed', isdoing : 'endorsing'},
            'endure' : {todo : 'endure', nowdoes : 'endures', yesterdaydid : 'endured', hasdone : 'endured', isdoing : 'enduring'},
            'engrave' : {todo : 'engrave', nowdoes : 'engraves', yesterdaydid : 'engraved', hasdone : 'engraved', isdoing : 'engraving'},
            'enjoy' : {todo : 'enjoy', nowdoes : 'enjoys', yesterdaydid : 'enjoyed', hasdone : 'enjoyed', isdoing : 'enjoying'},
            'enlarge' : {todo : 'enlarge', nowdoes : 'enlarges', yesterdaydid : 'enlarged', hasdone : 'enlarged', isdoing : 'enlarging'},
            'enlighten' : {todo : 'enlighten', nowdoes : 'enlightens', yesterdaydid : 'enlightened', hasdone : 'enlightened', isdoing : 'enlightening'},
            'enter' : {todo : 'enter', nowdoes : 'enters', yesterdaydid : 'entered', hasdone : 'entered', isdoing : 'entering'},
            'envy' : {todo : 'envy', nowdoes : 'envies', yesterdaydid : 'envied', hasdone : 'envied', isdoing : 'envying'},
            'erase' : {todo : 'erase', nowdoes : 'erases', yesterdaydid : 'erased', hasdone : 'erased', isdoing : 'erasing'},
            'escape' : {todo : 'escape', nowdoes : 'escapes', yesterdaydid : 'escaped', hasdone : 'escaped', isdoing : 'escaping'},
            'evaporate' : {todo : 'evaporate', nowdoes : 'evaporates', yesterdaydid : 'evaporated', hasdone : 'evaporated', isdoing : 'evaporating'},
            'exchange' : {todo : 'exchange', nowdoes : 'exchanges', yesterdaydid : 'exchanged', hasdone : 'exchanged', isdoing : 'exchanging'},
            'exclaim' : {todo : 'exclaim', nowdoes : 'exclaims', yesterdaydid : 'exclaimed', hasdone : 'exclaimed', isdoing : 'exclaiming'},
            'exclude' : {todo : 'exclude', nowdoes : 'excludes', yesterdaydid : 'excluded', hasdone : 'excluded', isdoing : 'excluding'},
            'exist' : {todo : 'exist', nowdoes : 'exists', yesterdaydid : 'existed', hasdone : 'existed', isdoing : 'existing'},
            'expand' : {todo : 'expand', nowdoes : 'expands', yesterdaydid : 'expanded', hasdone : 'expanded', isdoing : 'expanding'},
            'expect' : {todo : 'expect', nowdoes : 'expects', yesterdaydid : 'expected', hasdone : 'expected', isdoing : 'expecting'},
            'explain' : {todo : 'explain', nowdoes : 'explains', yesterdaydid : 'explained', hasdone : 'explained', isdoing : 'explaining'},
            'explore' : {todo : 'explore', nowdoes : 'explores', yesterdaydid : 'explored', hasdone : 'explored', isdoing : 'exploring'},
            'express' : {todo : 'express', nowdoes : 'expresses', yesterdaydid : 'expressed', hasdone : 'expressed', isdoing : 'expressing'},
            'extend' : {todo : 'extend', nowdoes : 'extends', yesterdaydid : 'extended', hasdone : 'extended', isdoing : 'extending'},
            'eye' : {todo : 'eye', nowdoes : 'eyes', yesterdaydid : 'eyed', hasdone : 'eyed', isdoing : 'eyeing'},
            'face' : {todo : 'face', nowdoes : 'faces', yesterdaydid : 'faced', hasdone : 'faced', isdoing : 'facing'},
            'fail' : {todo : 'fail', nowdoes : 'fails', yesterdaydid : 'failed', hasdone : 'failed', isdoing : 'failing'},
            'faint' : {todo : 'faint', nowdoes : 'faints', yesterdaydid : 'fainted', hasdone : 'fainted', isdoing : 'fainting'},
            'fall' : {todo : 'fall', nowdoes : 'falls', yesterdaydid : 'fell', hasdone : 'fallen', isdoing : 'falling'},
            'fan' : {todo : 'fan', nowdoes : 'fans', yesterdaydid : 'fanned', hasdone : 'fanned', isdoing : 'fanning'},
            'fancy' : {todo : 'fancy', nowdoes : 'fancies', yesterdaydid : 'fancied', hasdone : 'fancied', isdoing : 'fancying'},
            'favour' : {todo : 'favour', nowdoes : 'favours', yesterdaydid : 'favoured', hasdone : 'favoured', isdoing : 'favouring'},
            'fax' : {todo : 'fax', nowdoes : 'faxes', yesterdaydid : 'faxed', hasdone : 'faxed', isdoing : 'faxing'},
            'feed' : {todo : 'feed', nowdoes : 'feeds', yesterdaydid : 'fed', hasdone : 'fed', isdoing : 'feeding'},
            'feel' : {todo : 'feel', nowdoes : 'feels', yesterdaydid : 'felt', hasdone : 'felt', isdoing : 'feeling'},
            'ferry' : {todo : 'ferry', nowdoes : 'ferries', yesterdaydid : 'ferried', hasdone : 'ferried', isdoing : 'ferrying'},
            'fetch' : {todo : 'fetch', nowdoes : 'fetches', yesterdaydid : 'fetched', hasdone : 'fetched', isdoing : 'fetching'},
            'fight' : {todo : 'fight', nowdoes : 'fights', yesterdaydid : 'fought', hasdone : 'fought', isdoing : 'fighting'},
            'fill' : {todo : 'fill', nowdoes : 'fills', yesterdaydid : 'filled', hasdone : 'filled', isdoing : 'filling'},
            'find' : {todo : 'find', nowdoes : 'finds', yesterdaydid : 'found', hasdone : 'found', isdoing : 'finding'},
            'finish' : {todo : 'finish', nowdoes : 'finishes', yesterdaydid : 'finished', hasdone : 'finished', isdoing : 'finishing'},
            'fish' : {todo : 'fish', nowdoes : 'fishes', yesterdaydid : 'fished', hasdone : 'fished', isdoing : 'fishing'},
            'fit' : {todo : 'fit', nowdoes : 'fits', yesterdaydid : 'fit/fitted', hasdone : 'fit/fitted', isdoing : 'fitting'},
            'fix' : {todo : 'fix', nowdoes : 'fixes', yesterdaydid : 'fixed', hasdone : 'fixed', isdoing : 'fixing'},
            'fizz' : {todo : 'fizz', nowdoes : 'fizzes', yesterdaydid : 'fizzed', hasdone : 'fizzed', isdoing : 'fizzing'},
            'flap' : {todo : 'flap', nowdoes : 'flaps', yesterdaydid : 'flapped', hasdone : 'flapped', isdoing : 'flapping'},
            'flash' : {todo : 'flash', nowdoes : 'flashes', yesterdaydid : 'flashed', hasdone : 'flashed', isdoing : 'flashing'},
            'flee' : {todo : 'flee', nowdoes : 'flees', yesterdaydid : 'fled', hasdone : 'fled', isdoing : 'fleeing'},
            'fling' : {todo : 'fling', nowdoes : 'flings', yesterdaydid : 'flung', hasdone : 'flung', isdoing : 'flinging'},
            'float' : {todo : 'float', nowdoes : 'floats', yesterdaydid : 'floated', hasdone : 'floated', isdoing : 'floating'},
            'flop' : {todo : 'flop', nowdoes : 'flops', yesterdaydid : 'flopped', hasdone : 'flopped', isdoing : 'flopping'},
            'fly' : {todo : 'fly', nowdoes : 'flies', yesterdaydid : 'flew', hasdone : 'flown', isdoing : 'flying'},
            'fold' : {todo : 'fold', nowdoes : 'folds', yesterdaydid : 'folded', hasdone : 'folded', isdoing : 'folding'},
            'follow' : {todo : 'follow', nowdoes : 'follows', yesterdaydid : 'followed', hasdone : 'followed', isdoing : 'following'},
            'forbid' : {todo : 'forbid', nowdoes : 'forbids', yesterdaydid : 'forbade', hasdone : 'forbidden', isdoing : 'forbidding'},
            'force' : {todo : 'force', nowdoes : 'forces', yesterdaydid : 'forced', hasdone : 'forced', isdoing : 'forcing'},
            'forecast' : {todo : 'forecast', nowdoes : 'forecasts', yesterdaydid : 'forecast', hasdone : 'forecast', isdoing : 'forecasting'},
            'foretell' : {todo : 'foretell', nowdoes : 'foretells', yesterdaydid : 'foretold', hasdone : 'foretold', isdoing : 'foretelling'},
            'forget' : {todo : 'forget', nowdoes : 'forgets', yesterdaydid : 'forgot', hasdone : 'forgotten', isdoing : 'forgetting'},
            'forgive' : {todo : 'forgive', nowdoes : 'forgives', yesterdaydid : 'forgave', hasdone : 'forgiven', isdoing : 'forgiving'},
            'forlese' : {todo : 'forlese', nowdoes : 'forlese', yesterdaydid : 'forlore', hasdone : 'forlorn', isdoing : 'forlesing'},
            'form' : {todo : 'form', nowdoes : 'forms', yesterdaydid : 'formed', hasdone : 'formed', isdoing : 'forming'},
            'forsake' : {todo : 'forsake', nowdoes : 'forsakes', yesterdaydid : 'forsook', hasdone : 'forsaken', isdoing : 'forsaking'},
            'found' : {todo : 'found', nowdoes : 'founds', yesterdaydid : 'founded', hasdone : 'founded', isdoing : 'founding'},
            'frame' : {todo : 'frame', nowdoes : 'frames', yesterdaydid : 'framed', hasdone : 'framed', isdoing : 'framing'},
            'free' : {todo : 'free', nowdoes : 'frees', yesterdaydid : 'freed', hasdone : 'freed', isdoing : 'freeing'},
            'freeze' : {todo : 'freeze', nowdoes : 'freezes', yesterdaydid : 'froze', hasdone : 'frozen', isdoing : 'freezing'},
            'frighten' : {todo : 'frighten', nowdoes : 'frightens', yesterdaydid : 'frightened', hasdone : 'frightened', isdoing : 'frightening'},
            'fry' : {todo : 'fry', nowdoes : 'fries', yesterdaydid : 'fried', hasdone : 'fried', isdoing : 'frying'},
            'fulfil' : {todo : 'fulfil', nowdoes : 'fulfils', yesterdaydid : 'fulfilled', hasdone : 'fulfilled', isdoing : 'fulfilling'},
            'gag' : {todo : 'gag', nowdoes : 'gags', yesterdaydid : 'gagged', hasdone : 'gagged', isdoing : 'gagging'},
            'gain' : {todo : 'gain', nowdoes : 'gains', yesterdaydid : 'gained', hasdone : 'gained', isdoing : 'gaining'},
            'gainsay' : {todo : 'gainsay', nowdoes : 'gainsays', yesterdaydid : 'gainsaid', hasdone : 'gainsaid', isdoing : 'gainsaying'},
            'gash' : {todo : 'gash', nowdoes : 'gashes', yesterdaydid : 'gashed', hasdone : 'gashed', isdoing : 'gashing'},
            'gaze' : {todo : 'gaze', nowdoes : 'gazes', yesterdaydid : 'gazed', hasdone : 'gazed', isdoing : 'gazing'},
            'get' : {todo : 'get', nowdoes : 'gets', yesterdaydid : 'got', hasdone : 'got', isdoing : 'getting'},
            'give' : {todo : 'give', nowdoes : 'gives', yesterdaydid : 'gave', hasdone : 'given', isdoing : 'giving'},
            'glance' : {todo : 'glance', nowdoes : 'glances', yesterdaydid : 'glanced', hasdone : 'glanced', isdoing : 'glancing'},
            'glitter' : {todo : 'glitter', nowdoes : 'glitters', yesterdaydid : 'glittered', hasdone : 'glittered', isdoing : 'glittering'},
            'glow' : {todo : 'glow', nowdoes : 'glows', yesterdaydid : 'glowed', hasdone : 'glowed', isdoing : 'glowing'},
            'go' : {todo : 'go', nowdoes : 'goes', yesterdaydid : 'went', hasdone : 'gone', isdoing : 'going'},
            'google' : {todo : 'google', nowdoes : 'googles', yesterdaydid : 'googled', hasdone : 'googled', isdoing : 'googling'},
            'govern' : {todo : 'govern', nowdoes : 'governs', yesterdaydid : 'governed', hasdone : 'governed', isdoing : 'governing'},
            'grab' : {todo : 'grab', nowdoes : 'grabs', yesterdaydid : 'grabbed', hasdone : 'grabbed', isdoing : 'grabbing'},
            'grade' : {todo : 'grade', nowdoes : 'grades', yesterdaydid : 'graded', hasdone : 'graded', isdoing : 'grading'},
            'grant' : {todo : 'grant', nowdoes : 'grants', yesterdaydid : 'granted', hasdone : 'granted', isdoing : 'granting'},
            'greet' : {todo : 'greet', nowdoes : 'greets', yesterdaydid : 'greeted', hasdone : 'greeted', isdoing : 'greeting'},
            'grind' : {todo : 'grind', nowdoes : 'grinds', yesterdaydid : 'ground', hasdone : 'ground', isdoing : 'grinding'},
            'grip' : {todo : 'grip', nowdoes : 'grips', yesterdaydid : 'gripped', hasdone : 'gripped', isdoing : 'gripping'},
            'grow' : {todo : 'grow', nowdoes : 'grows', yesterdaydid : 'grew', hasdone : 'grown', isdoing : 'growing'},
            'guard' : {todo : 'guard', nowdoes : 'guards', yesterdaydid : 'guarded', hasdone : 'guarded', isdoing : 'guarding'},
            'guess' : {todo : 'guess', nowdoes : 'guesses', yesterdaydid : 'guessed', hasdone : 'guessed', isdoing : 'guessing'},
            'guide' : {todo : 'guide', nowdoes : 'guides', yesterdaydid : 'guided', hasdone : 'guided', isdoing : 'guiding'},
            'handle' : {todo : 'handle', nowdoes : 'handles', yesterdaydid : 'handled', hasdone : 'handled', isdoing : 'handling'},
            'hang' : {todo : 'hang', nowdoes : 'hangs', yesterdaydid : 'hung', hasdone : 'hung', isdoing : 'hanging'},
            'happen' : {todo : 'happen', nowdoes : 'happens', yesterdaydid : 'happened', hasdone : 'happened', isdoing : 'happening'},
            'harm' : {todo : 'harm', nowdoes : 'harms', yesterdaydid : 'harmed', hasdone : 'harmed', isdoing : 'harming'},
            'hatch' : {todo : 'hatch', nowdoes : 'hatches', yesterdaydid : 'hatched', hasdone : 'hatched', isdoing : 'hatching'},
            'hate' : {todo : 'hate', nowdoes : 'hates', yesterdaydid : 'hated', hasdone : 'hated', isdoing : 'hating'},
            'have' : {todo : 'have', nowdoes : 'has', yesterdaydid : 'had', hasdone : 'had', isdoing : 'having'},
            'heal' : {todo : 'heal', nowdoes : 'heals', yesterdaydid : 'healed', hasdone : 'healed', isdoing : 'healing'},
            'hear' : {todo : 'hear', nowdoes : 'hears', yesterdaydid : 'heard', hasdone : 'heard', isdoing : 'hearing'},
            'heave' : {todo : 'heave', nowdoes : 'heaves', yesterdaydid : 'hove', hasdone : 'hove', isdoing : 'heaving'},
            'help' : {todo : 'help', nowdoes : 'helps', yesterdaydid : 'helped', hasdone : 'helped', isdoing : 'helping'},
            'hew' : {todo : 'hew', nowdoes : 'hews', yesterdaydid : 'hewed', hasdone : 'hewn', isdoing : 'hewing'},
            'hide' : {todo : 'hide', nowdoes : 'hides', yesterdaydid : 'hid', hasdone : 'hidden', isdoing : 'hiding'},
            'hinder' : {todo : 'hinder', nowdoes : 'hinders', yesterdaydid : 'hindered', hasdone : 'hindered', isdoing : 'hindering'},
            'hiss' : {todo : 'hiss', nowdoes : 'hisses', yesterdaydid : 'hissed', hasdone : 'hissed', isdoing : 'hissing'},
            'hit' : {todo : 'hit', nowdoes : 'hits', yesterdaydid : 'hit', hasdone : 'hit', isdoing : 'hitting'},
            'hoax' : {todo : 'hoax', nowdoes : 'hoaxes', yesterdaydid : 'hoaxed', hasdone : 'hoaxed', isdoing : 'hoaxing'},
            'hold' : {todo : 'hold', nowdoes : 'holds', yesterdaydid : 'held', hasdone : 'held', isdoing : 'holding'},
            'hop' : {todo : 'hop', nowdoes : 'hops', yesterdaydid : 'hopped', hasdone : 'hopped', isdoing : 'hopping'},
            'hope' : {todo : 'hope', nowdoes : 'hopes', yesterdaydid : 'hoped', hasdone : 'hoped', isdoing : 'hoping'},
            'horrify' : {todo : 'horrify', nowdoes : 'horrifies', yesterdaydid : 'horrified', hasdone : 'horrified', isdoing : 'horrifying'},
            'hug' : {todo : 'hug', nowdoes : 'hugs', yesterdaydid : 'hugged', hasdone : 'hugged', isdoing : 'hugging'},
            'hum' : {todo : 'hum', nowdoes : 'hums', yesterdaydid : 'hummed', hasdone : 'hummed', isdoing : 'humming'},
            'humiliate' : {todo : 'humiliate', nowdoes : 'humiliates', yesterdaydid : 'humiliated', hasdone : 'humiliated', isdoing : 'humiliating'},
            'hunt' : {todo : 'hunt', nowdoes : 'hunts', yesterdaydid : 'hunted', hasdone : 'hunted', isdoing : 'hunting'},
            'hurl' : {todo : 'hurl', nowdoes : 'hurls', yesterdaydid : 'hurled', hasdone : 'hurled', isdoing : 'hurling'},
            'hurry' : {todo : 'hurry', nowdoes : 'hurries', yesterdaydid : 'hurried', hasdone : 'hurried', isdoing : 'hurrying'},
            'hurt' : {todo : 'hurt', nowdoes : 'hurts', yesterdaydid : 'hurt', hasdone : 'hurt', isdoing : 'hurting'},
            'hush' : {todo : 'hush', nowdoes : 'hushes', yesterdaydid : 'hushed', hasdone : 'hushed', isdoing : 'hushing'},
            'hustle' : {todo : 'hustle', nowdoes : 'hustles', yesterdaydid : 'hustled', hasdone : 'hustled', isdoing : 'hustling'},
            'hypnotize' : {todo : 'hypnotize', nowdoes : 'hypnotizes', yesterdaydid : 'hypnotized', hasdone : 'hypnotized', isdoing : 'hypnotizing'},
            'idealize' : {todo : 'idealize', nowdoes : 'idealizes', yesterdaydid : 'idealized', hasdone : 'idealized', isdoing : 'idealizing'},
            'identify' : {todo : 'identify', nowdoes : 'identifies', yesterdaydid : 'identified', hasdone : 'identified', isdoing : 'identifying'},
            'idolize' : {todo : 'idolize', nowdoes : 'idolizes', yesterdaydid : 'idolized', hasdone : 'idolized', isdoing : 'idolizing'},
            'ignite' : {todo : 'ignite', nowdoes : 'ignites', yesterdaydid : 'ignited', hasdone : 'ignited', isdoing : 'igniting'},
            'ignore' : {todo : 'ignore', nowdoes : 'ignores', yesterdaydid : 'ignored', hasdone : 'ignored', isdoing : 'ignoring'},
            'ill-treat' : {todo : 'ill-treat', nowdoes : 'ill-treats', yesterdaydid : 'ill-treated', hasdone : 'ill-treated', isdoing : 'ill-treating'},
            'illuminate' : {todo : 'illuminate', nowdoes : 'illuminates', yesterdaydid : 'illuminated', hasdone : 'illuminated', isdoing : 'illuminating'},
            'illumine' : {todo : 'illumine', nowdoes : 'illumines', yesterdaydid : 'illumined', hasdone : 'illumined', isdoing : 'illumining'},
            'illustrate' : {todo : 'illustrate', nowdoes : 'illustrates', yesterdaydid : 'illustrated', hasdone : 'illustrated', isdoing : 'illustrating'},
            'imagine' : {todo : 'imagine', nowdoes : 'imagines', yesterdaydid : 'imagined', hasdone : 'imagined', isdoing : 'imagining'},
            'imbibe' : {todo : 'imbibe', nowdoes : 'imbibes', yesterdaydid : 'imbibed', hasdone : 'imbibed', isdoing : 'imbibing'},
            'imitate' : {todo : 'imitate', nowdoes : 'imitates', yesterdaydid : 'imitated', hasdone : 'imitated', isdoing : 'imitating'},
            'immerse' : {todo : 'immerse', nowdoes : 'immerses', yesterdaydid : 'immersed', hasdone : 'immersed', isdoing : 'immersing'},
            'immolate' : {todo : 'immolate', nowdoes : 'immolates', yesterdaydid : 'immolated', hasdone : 'immolated', isdoing : 'immolating'},
            'immure' : {todo : 'immure', nowdoes : 'immures', yesterdaydid : 'immured', hasdone : 'immured', isdoing : 'immuring'},
            'impair' : {todo : 'impair', nowdoes : 'impairs', yesterdaydid : 'impaired', hasdone : 'impaired', isdoing : 'impairing'},
            'impart' : {todo : 'impart', nowdoes : 'imparts', yesterdaydid : 'imparted', hasdone : 'imparted', isdoing : 'imparting'},
            'impeach' : {todo : 'impeach', nowdoes : 'impeaches', yesterdaydid : 'impeached', hasdone : 'impeached', isdoing : 'impeaching'},
            'impede' : {todo : 'impede', nowdoes : 'impedes', yesterdaydid : 'impeded', hasdone : 'impeded', isdoing : 'impeding'},
            'impel' : {todo : 'impel', nowdoes : 'impels', yesterdaydid : 'impelled', hasdone : 'impelled', isdoing : 'impelling'},
            'impend' : {todo : 'impend', nowdoes : 'impends', yesterdaydid : 'impended', hasdone : 'impended', isdoing : 'impending'},
            'imperil' : {todo : 'imperil', nowdoes : 'imperils', yesterdaydid : 'imperilled', hasdone : 'imperilled', isdoing : 'imperilling'},
            'impinge' : {todo : 'impinge', nowdoes : 'impinges', yesterdaydid : 'impinged', hasdone : 'impinged', isdoing : 'impinging'},
            'implant' : {todo : 'implant', nowdoes : 'implants', yesterdaydid : 'implanted', hasdone : 'implanted', isdoing : 'implanting'},
            'implicate' : {todo : 'implicate', nowdoes : 'implicates', yesterdaydid : 'implicated', hasdone : 'implicated', isdoing : 'implicating'},
            'implode' : {todo : 'implode', nowdoes : 'implodes', yesterdaydid : 'imploded', hasdone : 'imploded', isdoing : 'imploding'},
            'implore' : {todo : 'implore', nowdoes : 'implores', yesterdaydid : 'implored', hasdone : 'implored', isdoing : 'imploring'},
            'imply' : {todo : 'imply', nowdoes : 'implies', yesterdaydid : 'implied', hasdone : 'implied', isdoing : 'implying'},
            'import' : {todo : 'import', nowdoes : 'imports', yesterdaydid : 'imported', hasdone : 'imported', isdoing : 'importing'},
            'impose' : {todo : 'impose', nowdoes : 'imposes', yesterdaydid : 'imposed', hasdone : 'imposed', isdoing : 'imposing'},
            'impress' : {todo : 'impress', nowdoes : 'impresses', yesterdaydid : 'impressed', hasdone : 'impressed', isdoing : 'impressing'},
            'imprint' : {todo : 'imprint', nowdoes : 'imprints', yesterdaydid : 'imprinted', hasdone : 'imprinted', isdoing : 'imprinting'},
            'imprison' : {todo : 'imprison', nowdoes : 'imprisons', yesterdaydid : 'imprisoned', hasdone : 'imprisoned', isdoing : 'imprisoning'},
            'improve' : {todo : 'improve', nowdoes : 'improves', yesterdaydid : 'improved', hasdone : 'improved', isdoing : 'improving'},
            'inaugurate' : {todo : 'inaugurate', nowdoes : 'inaugurates', yesterdaydid : 'inaugurated', hasdone : 'inaugurated', isdoing : 'inaugurating'},
            'incise' : {todo : 'incise', nowdoes : 'incises', yesterdaydid : 'incised', hasdone : 'incised', isdoing : 'incising'},
            'include' : {todo : 'include', nowdoes : 'includes', yesterdaydid : 'included', hasdone : 'included', isdoing : 'including'},
            'increase' : {todo : 'increase', nowdoes : 'increases', yesterdaydid : 'increased', hasdone : 'increased', isdoing : 'increasing'},
            'inculcate' : {todo : 'inculcate', nowdoes : 'inculcates', yesterdaydid : 'inculcated', hasdone : 'inculcated', isdoing : 'inculcating'},
            'indent' : {todo : 'indent', nowdoes : 'indents', yesterdaydid : 'indented', hasdone : 'indented', isdoing : 'indenting'},
            'indicate' : {todo : 'indicate', nowdoes : 'indicates', yesterdaydid : 'indicated', hasdone : 'indicated', isdoing : 'indicating'},
            'induce' : {todo : 'induce', nowdoes : 'induces', yesterdaydid : 'induced', hasdone : 'induced', isdoing : 'inducing'},
            'indulge' : {todo : 'indulge', nowdoes : 'indulges', yesterdaydid : 'indulged', hasdone : 'indulged', isdoing : 'indulging'},
            'infect' : {todo : 'infect', nowdoes : 'infects', yesterdaydid : 'infected', hasdone : 'infected', isdoing : 'infecting'},
            'infest' : {todo : 'infest', nowdoes : 'infests', yesterdaydid : 'infested', hasdone : 'infested', isdoing : 'infesting'},
            'inflame' : {todo : 'inflame', nowdoes : 'inflames', yesterdaydid : 'inflamed', hasdone : 'inflamed', isdoing : 'inflaming'},
            'inflate' : {todo : 'inflate', nowdoes : 'inflates', yesterdaydid : 'inflated', hasdone : 'inflated', isdoing : 'inflating'},
            'inflect' : {todo : 'inflect', nowdoes : 'inflects', yesterdaydid : 'inflected', hasdone : 'inflected', isdoing : 'inflecting'},
            'inform' : {todo : 'inform', nowdoes : 'informs', yesterdaydid : 'informed', hasdone : 'informed', isdoing : 'informing'},
            'infringe' : {todo : 'infringe', nowdoes : 'infringes', yesterdaydid : 'infringed', hasdone : 'infringed', isdoing : 'infringing'},
            'infuse' : {todo : 'infuse', nowdoes : 'infuses', yesterdaydid : 'infused', hasdone : 'infused', isdoing : 'infusing'},
            'ingest' : {todo : 'ingest', nowdoes : 'ingests', yesterdaydid : 'ingested', hasdone : 'ingested', isdoing : 'ingesting'},
            'inhabit' : {todo : 'inhabit', nowdoes : 'inhabits', yesterdaydid : 'inhabited', hasdone : 'inhabited', isdoing : 'inhabiting'},
            'inhale' : {todo : 'inhale', nowdoes : 'inhales', yesterdaydid : 'inhaled', hasdone : 'inhaled', isdoing : 'inhaling'},
            'inherit' : {todo : 'inherit', nowdoes : 'inherits', yesterdaydid : 'inherited', hasdone : 'inherited', isdoing : 'inheriting'},
            'initiate' : {todo : 'initiate', nowdoes : 'initiates', yesterdaydid : 'initiated', hasdone : 'initiated', isdoing : 'initiating'},
            'inject' : {todo : 'inject', nowdoes : 'injects', yesterdaydid : 'injected', hasdone : 'injected', isdoing : 'injecting'},
            'injure' : {todo : 'injure', nowdoes : 'injures', yesterdaydid : 'injured', hasdone : 'injured', isdoing : 'injuring'},
            'inlay' : {todo : 'inlay', nowdoes : 'inlays', yesterdaydid : 'inlaid', hasdone : 'inlaid', isdoing : 'inlaying'},
            'innovate' : {todo : 'innovate', nowdoes : 'innovates', yesterdaydid : 'innovated', hasdone : 'innovated', isdoing : 'innovating'},
            'input' : {todo : 'input', nowdoes : 'inputs', yesterdaydid : 'input', hasdone : 'input', isdoing : 'inputting'},
            'inquire' : {todo : 'inquire', nowdoes : 'inquires', yesterdaydid : 'inquired', hasdone : 'inquired', isdoing : 'inquiring'},
            'inscribe' : {todo : 'inscribe', nowdoes : 'inscribes', yesterdaydid : 'inscribed', hasdone : 'inscribed', isdoing : 'inscribing'},
            'insert' : {todo : 'insert', nowdoes : 'inserts', yesterdaydid : 'inserted', hasdone : 'inserted', isdoing : 'inserting'},
            'inspect' : {todo : 'inspect', nowdoes : 'inspects', yesterdaydid : 'inspected', hasdone : 'inspected', isdoing : 'inspecting'},
            'inspire' : {todo : 'inspire', nowdoes : 'inspires', yesterdaydid : 'inspired', hasdone : 'inspired', isdoing : 'inspiring'},
            'install' : {todo : 'install', nowdoes : 'installs', yesterdaydid : 'installed', hasdone : 'installed', isdoing : 'installing'},
            'insult' : {todo : 'insult', nowdoes : 'insults', yesterdaydid : 'insulted', hasdone : 'insulted', isdoing : 'insulting'},
            'insure' : {todo : 'insure', nowdoes : 'insures', yesterdaydid : 'insured', hasdone : 'insured', isdoing : 'insuring'},
            'integrate' : {todo : 'integrate', nowdoes : 'integrates', yesterdaydid : 'integrated', hasdone : 'integrated', isdoing : 'integrating'},
            'introduce' : {todo : 'introduce', nowdoes : 'introduces', yesterdaydid : 'introduced', hasdone : 'introduced', isdoing : 'introducing'},
            'invent' : {todo : 'invent', nowdoes : 'invents', yesterdaydid : 'invented', hasdone : 'invented', isdoing : 'inventing'},
            'invite' : {todo : 'invite', nowdoes : 'invites', yesterdaydid : 'invited', hasdone : 'invited', isdoing : 'inviting'},
            'join' : {todo : 'join', nowdoes : 'joins', yesterdaydid : 'joined', hasdone : 'joined', isdoing : 'joining'},
            'jump' : {todo : 'jump', nowdoes : 'jumps', yesterdaydid : 'jumped', hasdone : 'jumped', isdoing : 'jumping'},
            'justify' : {todo : 'justify', nowdoes : 'justifies', yesterdaydid : 'justified', hasdone : 'justified', isdoing : 'justifying'},
            'keep' : {todo : 'keep', nowdoes : 'keeps', yesterdaydid : 'kept', hasdone : 'kept', isdoing : 'keeping'},
            'kick' : {todo : 'kick', nowdoes : 'kicks', yesterdaydid : 'kicked', hasdone : 'kicked', isdoing : 'kicking'},
            'kid' : {todo : 'kid', nowdoes : 'kids', yesterdaydid : 'kidded', hasdone : 'kidded', isdoing : 'kidding'},
            'kill' : {todo : 'kill', nowdoes : 'kills', yesterdaydid : 'killed', hasdone : 'killed', isdoing : 'killing'},
            'kiss' : {todo : 'kiss', nowdoes : 'kisses', yesterdaydid : 'kissed', hasdone : 'kissed', isdoing : 'kissing'},
            'kneel' : {todo : 'kneel', nowdoes : 'kneels', yesterdaydid : 'knelt', hasdone : 'knelt', isdoing : 'kneeling'},
            'knit' : {todo : 'knit', nowdoes : 'knits', yesterdaydid : 'knit', hasdone : 'knit', isdoing : 'knitting'},
            'knock' : {todo : 'knock', nowdoes : 'knocks', yesterdaydid : 'knocked', hasdone : 'knocked', isdoing : 'knocking'},
            'know' : {todo : 'know', nowdoes : 'knows', yesterdaydid : 'knew', hasdone : 'known', isdoing : 'knowing'},
            'lade' : {todo : 'lade', nowdoes : 'lades', yesterdaydid : 'laded', hasdone : 'laden', isdoing : 'lading'},
            'land' : {todo : 'land', nowdoes : 'lands', yesterdaydid : 'landed', hasdone : 'landed', isdoing : 'landing'},
            'last' : {todo : 'last', nowdoes : 'lasts', yesterdaydid : 'lasted', hasdone : 'lasted', isdoing : 'lasting'},
            'latch' : {todo : 'latch', nowdoes : 'latches', yesterdaydid : 'latched', hasdone : 'latched', isdoing : 'latching'},
            'laugh' : {todo : 'laugh', nowdoes : 'laughs', yesterdaydid : 'laughed', hasdone : 'laughed', isdoing : 'laughing'},
            'lay' : {todo : 'lay', nowdoes : 'lays', yesterdaydid : 'laid', hasdone : 'laid', isdoing : 'laying'},
            'lead' : {todo : 'lead', nowdoes : 'leads', yesterdaydid : 'led', hasdone : 'led', isdoing : 'leading'},
            'leak' : {todo : 'leak', nowdoes : 'leaks', yesterdaydid : 'leaked', hasdone : 'leaked', isdoing : 'leaking'},
            'lean' : {todo : 'lean', nowdoes : 'leans', yesterdaydid : 'leant', hasdone : 'leant', isdoing : 'leaning'},
            'leap' : {todo : 'leap', nowdoes : 'leaps', yesterdaydid : 'leapt', hasdone : 'leapt', isdoing : 'leaping'},
            'learn' : {todo : 'learn', nowdoes : 'learns', yesterdaydid : 'learnt', hasdone : 'learnt', isdoing : 'learning'},
            'leave' : {todo : 'leave', nowdoes : 'leaves', yesterdaydid : 'left', hasdone : 'left', isdoing : 'leaving'},
            'leer' : {todo : 'leer', nowdoes : 'leers', yesterdaydid : 'leered', hasdone : 'leered', isdoing : 'leering'},
            'lend' : {todo : 'lend', nowdoes : 'lends', yesterdaydid : 'lent', hasdone : 'lent', isdoing : 'lending'},
            'let' : {todo : 'let', nowdoes : 'lets', yesterdaydid : 'let', hasdone : 'let', isdoing : 'letting'},
            'lick' : {todo : 'lick', nowdoes : 'licks', yesterdaydid : 'licked', hasdone : 'licked', isdoing : 'licking'},
            'lie' : {todo : 'lie', nowdoes : 'lies', yesterdaydid : 'lay', hasdone : 'lain', isdoing : 'lying'},
            /*'lie' : {todo : 'lie', nowdoes : 'lies', yesterdaydid : 'lied', hasdone : 'lied', isdoing : 'lying'},*/
            'lift' : {todo : 'lift', nowdoes : 'lifts', yesterdaydid : 'lifted', hasdone : 'lifted', isdoing : 'lifting'},
            'light' : {todo : 'light', nowdoes : 'lights', yesterdaydid : 'lit', hasdone : 'lit', isdoing : 'lighting'},
            'like' : {todo : 'like', nowdoes : 'likes', yesterdaydid : 'liked', hasdone : 'liked', isdoing : 'liking'},
            'limp' : {todo : 'limp', nowdoes : 'limps', yesterdaydid : 'limped', hasdone : 'limped', isdoing : 'limping'},
            'listen' : {todo : 'listen', nowdoes : 'listens', yesterdaydid : 'listened', hasdone : 'listened', isdoing : 'listening'},
            'live' : {todo : 'live', nowdoes : 'lives', yesterdaydid : 'lived', hasdone : 'lived', isdoing : 'living'},
            'look' : {todo : 'look', nowdoes : 'looks', yesterdaydid : 'looked', hasdone : 'looked', isdoing : 'looking'},
            'lose' : {todo : 'lose', nowdoes : 'loses', yesterdaydid : 'lost', hasdone : 'lost', isdoing : 'losing'},
            'love' : {todo : 'love', nowdoes : 'loves', yesterdaydid : 'loved', hasdone : 'loved', isdoing : 'loving'},
            'magnify' : {todo : 'magnify', nowdoes : 'magnifies', yesterdaydid : 'magnified', hasdone : 'magnified', isdoing : 'magnifying'},
            'maintain' : {todo : 'maintain', nowdoes : 'maintains', yesterdaydid : 'maintained', hasdone : 'maintained', isdoing : 'maintaining'},
            'make' : {todo : 'make', nowdoes : 'makes', yesterdaydid : 'made', hasdone : 'made', isdoing : 'making'},
            'manage' : {todo : 'manage', nowdoes : 'manages', yesterdaydid : 'managed', hasdone : 'managed', isdoing : 'managing'},
            'march' : {todo : 'march', nowdoes : 'marches', yesterdaydid : 'marched', hasdone : 'marched', isdoing : 'marching'},
            'mark' : {todo : 'mark', nowdoes : 'marks', yesterdaydid : 'marked', hasdone : 'marked', isdoing : 'marking'},
            'marry' : {todo : 'marry', nowdoes : 'marries', yesterdaydid : 'married', hasdone : 'married', isdoing : 'marrying'},
            'mash' : {todo : 'mash', nowdoes : 'mashes', yesterdaydid : 'mashed', hasdone : 'mashed', isdoing : 'mashing'},
            'match' : {todo : 'match', nowdoes : 'matches', yesterdaydid : 'matched', hasdone : 'matched', isdoing : 'matching'},
            'matter' : {todo : 'matter', nowdoes : 'matters', yesterdaydid : 'mattered', hasdone : 'mattered', isdoing : 'mattering'},
            'mean' : {todo : 'mean', nowdoes : 'means', yesterdaydid : 'meant', hasdone : 'meant', isdoing : 'meaning'},
            'measure' : {todo : 'measure', nowdoes : 'measures', yesterdaydid : 'measured', hasdone : 'measured', isdoing : 'measuring'},
            'meet' : {todo : 'meet', nowdoes : 'meets', yesterdaydid : 'met', hasdone : 'met', isdoing : 'meeting'},
            'melt' : {todo : 'melt', nowdoes : 'melts', yesterdaydid : 'melted', hasdone : 'melted', isdoing : 'melting'},
            'merge' : {todo : 'merge', nowdoes : 'merges', yesterdaydid : 'merged', hasdone : 'merged', isdoing : 'merging'},
            'mew' : {todo : 'mew', nowdoes : 'mews', yesterdaydid : 'mewed', hasdone : 'mewed', isdoing : 'mewing'},
            'migrate' : {todo : 'migrate', nowdoes : 'migrates', yesterdaydid : 'migrated', hasdone : 'migrated', isdoing : 'migrating'},
            'milk' : {todo : 'milk', nowdoes : 'milks', yesterdaydid : 'milked', hasdone : 'milked', isdoing : 'milking'},
            'mind' : {todo : 'mind', nowdoes : 'minds', yesterdaydid : 'minded', hasdone : 'minded', isdoing : 'minding'},
            'mislead' : {todo : 'mislead', nowdoes : 'misleads', yesterdaydid : 'misled', hasdone : 'misled', isdoing : 'misleading'},
            'miss' : {todo : 'miss', nowdoes : 'misses', yesterdaydid : 'missed', hasdone : 'missed', isdoing : 'missing'},
            'mistake' : {todo : 'mistake', nowdoes : 'mistakes', yesterdaydid : 'mistook', hasdone : 'mistaken', isdoing : 'mistaking'},
            'misuse' : {todo : 'misuse', nowdoes : 'misuses', yesterdaydid : 'misused', hasdone : 'misused', isdoing : 'misusing'},
            'mix' : {todo : 'mix', nowdoes : 'mixes', yesterdaydid : 'mixed', hasdone : 'mixed', isdoing : 'mixing'},
            'moan' : {todo : 'moan', nowdoes : 'moans', yesterdaydid : 'moaned', hasdone : 'moaned', isdoing : 'moaning'},
            'modify' : {todo : 'modify', nowdoes : 'modifies', yesterdaydid : 'modified', hasdone : 'modified', isdoing : 'modifying'},
            'moo' : {todo : 'moo', nowdoes : 'moos', yesterdaydid : 'mooed', hasdone : 'mooed', isdoing : 'mooing'},
            'motivate' : {todo : 'motivate', nowdoes : 'motivates', yesterdaydid : 'motivated', hasdone : 'motivated', isdoing : 'motivating'},
            'mould' : {todo : 'mould', nowdoes : 'moulds', yesterdaydid : 'moulded', hasdone : 'moulded', isdoing : 'moulding'},
            'moult' : {todo : 'moult', nowdoes : 'moults', yesterdaydid : 'moulted', hasdone : 'moulted', isdoing : 'moulting'},
            'move' : {todo : 'move', nowdoes : 'moves', yesterdaydid : 'moved', hasdone : 'moved', isdoing : 'moving'},
            'mow' : {todo : 'mow', nowdoes : 'mows', yesterdaydid : 'mowed', hasdone : 'mown', isdoing : 'mowing'},
            'multiply' : {todo : 'multiply', nowdoes : 'multiplies', yesterdaydid : 'multiplied', hasdone : 'multiplied', isdoing : 'multiplying'},
            'murmur' : {todo : 'murmur', nowdoes : 'murmurs', yesterdaydid : 'murmured', hasdone : 'murmured', isdoing : 'murmuring'},
            'nail' : {todo : 'nail', nowdoes : 'nails', yesterdaydid : 'nailed', hasdone : 'nailed', isdoing : 'nailing'},
            'nap' : {todo : 'nap', nowdoes : 'naps', yesterdaydid : 'napped', hasdone : 'napped', isdoing : 'napping'},
            'need' : {todo : 'need', nowdoes : 'needs', yesterdaydid : 'needed', hasdone : 'needed', isdoing : 'needing'},
            'neglect' : {todo : 'neglect', nowdoes : 'neglects', yesterdaydid : 'neglected', hasdone : 'neglected', isdoing : 'neglecting'},
            'nip' : {todo : 'nip', nowdoes : 'nips', yesterdaydid : 'nipped', hasdone : 'nipped', isdoing : 'nipping'},
            'nod' : {todo : 'nod', nowdoes : 'nods', yesterdaydid : 'nodded', hasdone : 'nodded', isdoing : 'nodding'},
            'note' : {todo : 'note', nowdoes : 'notes', yesterdaydid : 'noted', hasdone : 'noted', isdoing : 'noting'},
            'notice' : {todo : 'notice', nowdoes : 'notices', yesterdaydid : 'noticed', hasdone : 'noticed', isdoing : 'noticing'},
            'notify' : {todo : 'notify', nowdoes : 'notifies', yesterdaydid : 'notified', hasdone : 'notified', isdoing : 'notifying'},
            'nourish' : {todo : 'nourish', nowdoes : 'nourishes', yesterdaydid : 'nourished', hasdone : 'nourished', isdoing : 'nourishing'},
            'nurse' : {todo : 'nurse', nowdoes : 'nurses', yesterdaydid : 'nursed', hasdone : 'nursed', isdoing : 'nursing'},
            'obey' : {todo : 'obey', nowdoes : 'obeys', yesterdaydid : 'obeyed', hasdone : 'obeyed', isdoing : 'obeying'},
            'oblige' : {todo : 'oblige', nowdoes : 'obliges', yesterdaydid : 'obliged', hasdone : 'obliged', isdoing : 'obliging'},
            'observe' : {todo : 'observe', nowdoes : 'observes', yesterdaydid : 'observed', hasdone : 'observed', isdoing : 'observing'},
            'obstruct' : {todo : 'obstruct', nowdoes : 'obstructs', yesterdaydid : 'obstructed', hasdone : 'obstructed', isdoing : 'obstructing'},
            'obtain' : {todo : 'obtain', nowdoes : 'obtains', yesterdaydid : 'obtained', hasdone : 'obtained', isdoing : 'obtaining'},
            'occupy' : {todo : 'occupy', nowdoes : 'occupies', yesterdaydid : 'occupied', hasdone : 'occupied', isdoing : 'occupying'},
            'occur' : {todo : 'occur', nowdoes : 'occurs', yesterdaydid : 'occurred', hasdone : 'occurred', isdoing : 'occurring'},
            'offer' : {todo : 'offer', nowdoes : 'offers', yesterdaydid : 'offered', hasdone : 'offered', isdoing : 'offering'},
            'offset' : {todo : 'offset', nowdoes : 'offsets', yesterdaydid : 'offset', hasdone : 'offset', isdoing : 'offsetting'},
            'omit' : {todo : 'omit', nowdoes : 'omits', yesterdaydid : 'omitted', hasdone : 'omitted', isdoing : 'omitting'},
            'ooze' : {todo : 'ooze', nowdoes : 'oozes', yesterdaydid : 'oozed', hasdone : 'oozed', isdoing : 'oozing'},
            'open' : {todo : 'open', nowdoes : 'opens', yesterdaydid : 'opened', hasdone : 'opened', isdoing : 'opening'},
            'operate' : {todo : 'operate', nowdoes : 'operates', yesterdaydid : 'operated', hasdone : 'operated', isdoing : 'operating'},
            'opine' : {todo : 'opine', nowdoes : 'opines', yesterdaydid : 'opined', hasdone : 'opined', isdoing : 'opining'},
            'oppress' : {todo : 'oppress', nowdoes : 'oppresses', yesterdaydid : 'oppressed', hasdone : 'oppressed', isdoing : 'oppressing'},
            'opt' : {todo : 'opt', nowdoes : 'opts', yesterdaydid : 'opted', hasdone : 'opted', isdoing : 'opting'},
            'optimize' : {todo : 'optimize', nowdoes : 'optimizes', yesterdaydid : 'optimized', hasdone : 'optimized', isdoing : 'optimizing'},
            'order' : {todo : 'order', nowdoes : 'orders', yesterdaydid : 'ordered', hasdone : 'ordered', isdoing : 'ordering'},
            'organize' : {todo : 'organize', nowdoes : 'organizes', yesterdaydid : 'organized', hasdone : 'organized', isdoing : 'organizing'},
            'originate' : {todo : 'originate', nowdoes : 'originates', yesterdaydid : 'originated', hasdone : 'originated', isdoing : 'originating'},
            'output' : {todo : 'output', nowdoes : 'outputs', yesterdaydid : 'output', hasdone : 'output', isdoing : 'outputting'},
            'overflow' : {todo : 'overflow', nowdoes : 'overflows', yesterdaydid : 'overflowed', hasdone : 'overflowed', isdoing : 'overflowing'},
            'overtake' : {todo : 'overtake', nowdoes : 'overtakes', yesterdaydid : 'overtook', hasdone : 'overtaken', isdoing : 'overtaking'},
            'owe' : {todo : 'owe', nowdoes : 'owes', yesterdaydid : 'owed', hasdone : 'owed', isdoing : 'owing'},
            'own' : {todo : 'own', nowdoes : 'owns', yesterdaydid : 'owned', hasdone : 'owned', isdoing : 'owning'},
            'pacify' : {todo : 'pacify', nowdoes : 'pacifies', yesterdaydid : 'pacified', hasdone : 'pacified', isdoing : 'pacifying'},
            'paint' : {todo : 'paint', nowdoes : 'paints', yesterdaydid : 'painted', hasdone : 'painted', isdoing : 'painting'},
            'pardon' : {todo : 'pardon', nowdoes : 'pardons', yesterdaydid : 'pardoned', hasdone : 'pardoned', isdoing : 'pardoning'},
            'part' : {todo : 'part', nowdoes : 'parts', yesterdaydid : 'parted', hasdone : 'parted', isdoing : 'parting'},
            'partake' : {todo : 'partake', nowdoes : 'partakes', yesterdaydid : 'partook', hasdone : 'partaken', isdoing : 'partaking'},
            'participate' : {
              todo : 'participate',
              nowdoes : 'participates',
              yesterdaydid : 'participated',
              hasdone : 'participated',
              isdoing : 'participating'
            },
            'pass' : {todo : 'pass', nowdoes : 'passes', yesterdaydid : 'passed', hasdone : 'passed', isdoing : 'passing'},
            'paste' : {todo : 'paste', nowdoes : 'pastes', yesterdaydid : 'pasted', hasdone : 'pasted', isdoing : 'pasting'},
            'pat' : {todo : 'pat', nowdoes : 'pats', yesterdaydid : 'patted', hasdone : 'patted', isdoing : 'patting'},
            'patch' : {todo : 'patch', nowdoes : 'patches', yesterdaydid : 'patched', hasdone : 'patched', isdoing : 'patching'},
            'pause' : {todo : 'pause', nowdoes : 'pauses', yesterdaydid : 'paused', hasdone : 'paused', isdoing : 'pausing'},
            'pay' : {todo : 'pay', nowdoes : 'pays', yesterdaydid : 'paid', hasdone : 'paid', isdoing : 'paying'},
            'peep' : {todo : 'peep', nowdoes : 'peeps', yesterdaydid : 'peeped', hasdone : 'peeped', isdoing : 'peeping'},
            'perish' : {todo : 'perish', nowdoes : 'perishes', yesterdaydid : 'perished', hasdone : 'perished', isdoing : 'perishing'},
            'permit' : {todo : 'permit', nowdoes : 'permits', yesterdaydid : 'permitted', hasdone : 'permitted', isdoing : 'permitting'},
            'persuade' : {todo : 'persuade', nowdoes : 'persuades', yesterdaydid : 'persuaded', hasdone : 'persuaded', isdoing : 'persuading'},
            'phone' : {todo : 'phone', nowdoes : 'phones', yesterdaydid : 'phoned', hasdone : 'phoned', isdoing : 'phoning'},
            'place' : {todo : 'place', nowdoes : 'places', yesterdaydid : 'placed', hasdone : 'placed', isdoing : 'placing'},
            'plan' : {todo : 'plan', nowdoes : 'plans', yesterdaydid : 'planned', hasdone : 'planned', isdoing : 'planning'},
            'play' : {todo : 'play', nowdoes : 'plays', yesterdaydid : 'played', hasdone : 'played', isdoing : 'playing'},
            'plead' : {todo : 'plead', nowdoes : 'pleads', yesterdaydid : 'pled', hasdone : 'pled', isdoing : 'pleading'},
            'please' : {todo : 'please', nowdoes : 'pleases', yesterdaydid : 'pleased', hasdone : 'pleased', isdoing : 'pleasing'},
            'plod' : {todo : 'plod', nowdoes : 'plods', yesterdaydid : 'plodded', hasdone : 'plodded', isdoing : 'plodding'},
            'plot' : {todo : 'plot', nowdoes : 'plots', yesterdaydid : 'plotted', hasdone : 'plotted', isdoing : 'plotting'},
            'pluck' : {todo : 'pluck', nowdoes : 'plucks', yesterdaydid : 'plucked', hasdone : 'plucked', isdoing : 'plucking'},
            'ply' : {todo : 'ply', nowdoes : 'plies', yesterdaydid : 'plied', hasdone : 'plied', isdoing : 'plying'},
            'point' : {todo : 'point', nowdoes : 'points', yesterdaydid : 'pointed', hasdone : 'pointed', isdoing : 'pointing'},
            'polish' : {todo : 'polish', nowdoes : 'polishes', yesterdaydid : 'polished', hasdone : 'polished', isdoing : 'polishing'},
            'pollute' : {todo : 'pollute', nowdoes : 'pollutes', yesterdaydid : 'polluted', hasdone : 'polluted', isdoing : 'polluting'},
            'ponder' : {todo : 'ponder', nowdoes : 'ponders', yesterdaydid : 'pondered', hasdone : 'pondered', isdoing : 'pondering'},
            'pour' : {todo : 'pour', nowdoes : 'pours', yesterdaydid : 'poured', hasdone : 'poured', isdoing : 'pouring'},
            'pout' : {todo : 'pout', nowdoes : 'pouts', yesterdaydid : 'pouted', hasdone : 'pouted', isdoing : 'pouting'},
            'practise' : {todo : 'practise', nowdoes : 'practises', yesterdaydid : 'practised', hasdone : 'practised', isdoing : 'practising'},
            'praise' : {todo : 'praise', nowdoes : 'praises', yesterdaydid : 'praised', hasdone : 'praised', isdoing : 'praising'},
            'pray' : {todo : 'pray', nowdoes : 'prays', yesterdaydid : 'prayed', hasdone : 'prayed', isdoing : 'praying'},
            'preach' : {todo : 'preach', nowdoes : 'preaches', yesterdaydid : 'preached', hasdone : 'preached', isdoing : 'preaching'},
            'prefer' : {todo : 'prefer', nowdoes : 'prefers', yesterdaydid : 'preferred', hasdone : 'preferred', isdoing : 'preferring'},
            'prepare' : {todo : 'prepare', nowdoes : 'prepares', yesterdaydid : 'prepared', hasdone : 'prepared', isdoing : 'preparing'},
            'prescribe' : {todo : 'prescribe', nowdoes : 'prescribes', yesterdaydid : 'prescribed', hasdone : 'prescribed', isdoing : 'prescribing'},
            'present' : {todo : 'present', nowdoes : 'presents', yesterdaydid : 'presented', hasdone : 'presented', isdoing : 'presenting'},
            'preserve' : {todo : 'preserve', nowdoes : 'preserves', yesterdaydid : 'preserved', hasdone : 'preserved', isdoing : 'preserving'},
            'preset' : {todo : 'preset', nowdoes : 'presets', yesterdaydid : 'preset', hasdone : 'preset', isdoing : 'presetting'},
            'preside' : {todo : 'preside', nowdoes : 'presides', yesterdaydid : 'presided', hasdone : 'presided', isdoing : 'presiding'},
            'press' : {todo : 'press', nowdoes : 'presses', yesterdaydid : 'pressed', hasdone : 'pressed', isdoing : 'pressing'},
            'pretend' : {todo : 'pretend', nowdoes : 'pretends', yesterdaydid : 'pretended', hasdone : 'pretended', isdoing : 'pretending'},
            'prevent' : {todo : 'prevent', nowdoes : 'prevents', yesterdaydid : 'prevented', hasdone : 'prevented', isdoing : 'preventing'},
            'print' : {todo : 'print', nowdoes : 'prints', yesterdaydid : 'printed', hasdone : 'printed', isdoing : 'printing'},
            'proceed' : {todo : 'proceed', nowdoes : 'proceeds', yesterdaydid : 'proceeded', hasdone : 'proceeded', isdoing : 'proceeding'},
            'produce' : {todo : 'produce', nowdoes : 'produces', yesterdaydid : 'produced', hasdone : 'produced', isdoing : 'producing'},
            'progress' : {todo : 'progress', nowdoes : 'progresses', yesterdaydid : 'progressed', hasdone : 'progressed', isdoing : 'progressing'},
            'prohibit' : {todo : 'prohibit', nowdoes : 'prohibits', yesterdaydid : 'prohibited', hasdone : 'prohibited', isdoing : 'prohibiting'},
            'promise' : {todo : 'promise', nowdoes : 'promises', yesterdaydid : 'promised', hasdone : 'promised', isdoing : 'promising'},
            'propose' : {todo : 'propose', nowdoes : 'proposes', yesterdaydid : 'proposed', hasdone : 'proposed', isdoing : 'proposing'},
            'prosecute' : {todo : 'prosecute', nowdoes : 'prosecutes', yesterdaydid : 'prosecuted', hasdone : 'prosecuted', isdoing : 'prosecuting'},
            'protect' : {todo : 'protect', nowdoes : 'protects', yesterdaydid : 'protected', hasdone : 'protected', isdoing : 'protecting'},
            'prove' : {todo : 'prove', nowdoes : 'proves', yesterdaydid : 'proved', hasdone : 'proved', isdoing : 'proving'},
            'provide' : {todo : 'provide', nowdoes : 'provides', yesterdaydid : 'provided', hasdone : 'provided', isdoing : 'providing'},
            'pull' : {todo : 'pull', nowdoes : 'pulls', yesterdaydid : 'pulled', hasdone : 'pulled', isdoing : 'pulling'},
            'punish' : {todo : 'punish', nowdoes : 'punishes', yesterdaydid : 'punished', hasdone : 'punished', isdoing : 'punishing'},
            'purify' : {todo : 'purify', nowdoes : 'purifies', yesterdaydid : 'purified', hasdone : 'purified', isdoing : 'purifying'},
            'push' : {todo : 'push', nowdoes : 'pushes', yesterdaydid : 'pushed', hasdone : 'pushed', isdoing : 'pushing'},
            'put' : {todo : 'put', nowdoes : 'puts', yesterdaydid : 'put', hasdone : 'put', isdoing : 'putting'},
            'qualify' : {todo : 'qualify', nowdoes : 'qualifies', yesterdaydid : 'qualified', hasdone : 'qualified', isdoing : 'qualifying'},
            'quarrel' : {todo : 'quarrel', nowdoes : 'quarrels', yesterdaydid : 'quarrelled', hasdone : 'quarrelled', isdoing : 'quarrelling'},
            'question' : {todo : 'question', nowdoes : 'questions', yesterdaydid : 'questioned', hasdone : 'questioned', isdoing : 'questioning'},
            'quit' : {todo : 'quit', nowdoes : 'quits', yesterdaydid : 'quit', hasdone : 'quit', isdoing : 'quitting'},
            'race' : {todo : 'race', nowdoes : 'races', yesterdaydid : 'raced', hasdone : 'raced', isdoing : 'racing'},
            'rain' : {todo : 'rain', nowdoes : 'rains', yesterdaydid : 'rained', hasdone : 'rained', isdoing : 'raining'},
            'rattle' : {todo : 'rattle', nowdoes : 'rattles', yesterdaydid : 'rattled', hasdone : 'rattled', isdoing : 'rattling'},
            'reach' : {todo : 'reach', nowdoes : 'reaches', yesterdaydid : 'reached', hasdone : 'reached', isdoing : 'reaching'},
            'read' : {todo : 'read', nowdoes : 'reads', yesterdaydid : 'read', hasdone : 'read', isdoing : 'reading'},
            'realize' : {todo : 'realize', nowdoes : 'realizes', yesterdaydid : 'realized', hasdone : 'realized', isdoing : 'realizing'},
            'rebuild' : {todo : 'rebuild', nowdoes : 'rebuilds', yesterdaydid : 'rebuilt', hasdone : 'rebuilt', isdoing : 'rebuilding'},
            'recall' : {todo : 'recall', nowdoes : 'recalls', yesterdaydid : 'recalled', hasdone : 'recalled', isdoing : 'recalling'},
            'recast' : {todo : 'recast', nowdoes : 'recasts', yesterdaydid : 'recast', hasdone : 'recast', isdoing : 'recasting'},
            'receive' : {todo : 'receive', nowdoes : 'receives', yesterdaydid : 'received', hasdone : 'received', isdoing : 'receiving'},
            'recite' : {todo : 'recite', nowdoes : 'recites', yesterdaydid : 'recited', hasdone : 'recited', isdoing : 'reciting'},
            'recognize' : {todo : 'recognize', nowdoes : 'recognizes', yesterdaydid : 'recognized', hasdone : 'recognized', isdoing : 'recognizing'},
            'recollect' : {todo : 'recollect', nowdoes : 'recollects', yesterdaydid : 'recollected', hasdone : 'recollected', isdoing : 'recollecting'},
            'recur' : {todo : 'recur', nowdoes : 'recurs', yesterdaydid : 'recurred', hasdone : 'recurred', isdoing : 'recurring'},
            'redo' : {todo : 'redo', nowdoes : 'redoes', yesterdaydid : 'redid', hasdone : 'redone', isdoing : 'redoing'},
            'reduce' : {todo : 'reduce', nowdoes : 'reduces', yesterdaydid : 'reduced', hasdone : 'reduced', isdoing : 'reducing'},
            'refer' : {todo : 'refer', nowdoes : 'refers', yesterdaydid : 'referred', hasdone : 'referred', isdoing : 'referring'},
            'reflect' : {todo : 'reflect', nowdoes : 'reflects', yesterdaydid : 'reflected', hasdone : 'reflected', isdoing : 'reflecting'},
            'refuse' : {todo : 'refuse', nowdoes : 'refuses', yesterdaydid : 'refused', hasdone : 'refused', isdoing : 'refusing'},
            'regard' : {todo : 'regard', nowdoes : 'regards', yesterdaydid : 'regarded', hasdone : 'regarded', isdoing : 'regarding'},
            'regret' : {todo : 'regret', nowdoes : 'regrets', yesterdaydid : 'regretted', hasdone : 'regretted', isdoing : 'regretting'},
            'relate' : {todo : 'relate', nowdoes : 'relates', yesterdaydid : 'related', hasdone : 'related', isdoing : 'relating'},
            'relax' : {todo : 'relax', nowdoes : 'relaxes', yesterdaydid : 'relaxed', hasdone : 'relaxed', isdoing : 'relaxing'},
            'rely' : {todo : 'rely', nowdoes : 'relies', yesterdaydid : 'relied', hasdone : 'relied', isdoing : 'relying'},
            'remain' : {todo : 'remain', nowdoes : 'remains', yesterdaydid : 'remained', hasdone : 'remained', isdoing : 'remaining'},
            'remake' : {todo : 'remake', nowdoes : 'remakes', yesterdaydid : 'remade', hasdone : 'remade', isdoing : 'remaking'},
            'remove' : {todo : 'remove', nowdoes : 'removes', yesterdaydid : 'removed', hasdone : 'removed', isdoing : 'removing'},
            'rend' : {todo : 'rend', nowdoes : 'rends', yesterdaydid : 'rent', hasdone : 'rent', isdoing : 'rending'},
            'renew' : {todo : 'renew', nowdoes : 'renews', yesterdaydid : 'renewed', hasdone : 'renewed', isdoing : 'renewing'},
            'renounce' : {todo : 'renounce', nowdoes : 'renounces', yesterdaydid : 'renounced', hasdone : 'renounced', isdoing : 'renouncing'},
            'repair' : {todo : 'repair', nowdoes : 'repairs', yesterdaydid : 'repaired', hasdone : 'repaired', isdoing : 'repairing'},
            'repeat' : {todo : 'repeat', nowdoes : 'repeats', yesterdaydid : 'repeated', hasdone : 'repeated', isdoing : 'repeating'},
            'replace' : {todo : 'replace', nowdoes : 'replaces', yesterdaydid : 'replaced', hasdone : 'replaced', isdoing : 'replacing'},
            'reply' : {todo : 'reply', nowdoes : 'replies', yesterdaydid : 'replied', hasdone : 'replied', isdoing : 'replying'},
            'report' : {todo : 'report', nowdoes : 'reports', yesterdaydid : 'reported', hasdone : 'reported', isdoing : 'reporting'},
            'request' : {todo : 'request', nowdoes : 'requests', yesterdaydid : 'requested', hasdone : 'requested', isdoing : 'requesting'},
            'resell' : {todo : 'resell', nowdoes : 'resells', yesterdaydid : 'resold', hasdone : 'resold', isdoing : 'reselling'},
            'resemble' : {todo : 'resemble', nowdoes : 'resembles', yesterdaydid : 'resembled', hasdone : 'resembled', isdoing : 'resembling'},
            'reset' : {todo : 'reset', nowdoes : 'resets', yesterdaydid : 'reset', hasdone : 'reset', isdoing : 'resetting'},
            'resist' : {todo : 'resist', nowdoes : 'resists', yesterdaydid : 'resisted', hasdone : 'resisted', isdoing : 'resisting'},
            'resolve' : {todo : 'resolve', nowdoes : 'resolves', yesterdaydid : 'resolved', hasdone : 'resolved', isdoing : 'resolving'},
            'respect' : {todo : 'respect', nowdoes : 'respects', yesterdaydid : 'respected', hasdone : 'respected', isdoing : 'respecting'},
            'rest' : {todo : 'rest', nowdoes : 'rests', yesterdaydid : 'rested', hasdone : 'rested', isdoing : 'resting'},
            'restrain' : {todo : 'restrain', nowdoes : 'restrains', yesterdaydid : 'restrained', hasdone : 'restrained', isdoing : 'restraining'},
            'retain' : {todo : 'retain', nowdoes : 'retains', yesterdaydid : 'retained', hasdone : 'retained', isdoing : 'retaining'},
            'retch' : {todo : 'retch', nowdoes : 'retches', yesterdaydid : 'retched', hasdone : 'retched', isdoing : 'retching'},
            'retire' : {todo : 'retire', nowdoes : 'retires', yesterdaydid : 'retired', hasdone : 'retired', isdoing : 'retiring'},
            'return' : {todo : 'return', nowdoes : 'returns', yesterdaydid : 'returned', hasdone : 'returned', isdoing : 'returning'},
            'reuse' : {todo : 'reuse', nowdoes : 'reuses', yesterdaydid : 'reused', hasdone : 'reused', isdoing : 'reusing'},
            'review' : {todo : 'review', nowdoes : 'reviews', yesterdaydid : 'reviewed', hasdone : 'reviewed', isdoing : 'reviewing'},
            'rewind' : {todo : 'rewind', nowdoes : 'rewinds', yesterdaydid : 'rewound', hasdone : 'rewound', isdoing : 'rewinding'},
            'rid' : {todo : 'rid', nowdoes : 'rids', yesterdaydid : 'rid', hasdone : 'rid', isdoing : 'ridding'},
            'ride' : {todo : 'ride', nowdoes : 'rides', yesterdaydid : 'rode', hasdone : 'ridden', isdoing : 'riding'},
            'ring' : {todo : 'ring', nowdoes : 'rings', yesterdaydid : 'rang', hasdone : 'rung', isdoing : 'ringing'},
            'rise' : {todo : 'rise', nowdoes : 'rises', yesterdaydid : 'rose', hasdone : 'risen', isdoing : 'rising'},
            'roar' : {todo : 'roar', nowdoes : 'roars', yesterdaydid : 'roared', hasdone : 'roared', isdoing : 'roaring'},
            'rob' : {todo : 'rob', nowdoes : 'robs', yesterdaydid : 'robbed', hasdone : 'robbed', isdoing : 'robbing'},
            'roll' : {todo : 'roll', nowdoes : 'rolls', yesterdaydid : 'rolled', hasdone : 'rolled', isdoing : 'rolling'},
            'rot' : {todo : 'rot', nowdoes : 'rots', yesterdaydid : 'rotted', hasdone : 'rotted', isdoing : 'rotting'},
            'rub' : {todo : 'rub', nowdoes : 'rubs', yesterdaydid : 'rubbed', hasdone : 'rubbed', isdoing : 'rubbing'},
            'rule' : {todo : 'rule', nowdoes : 'rules', yesterdaydid : 'ruled', hasdone : 'ruled', isdoing : 'ruling'},
            'run' : {todo : 'run', nowdoes : 'runs', yesterdaydid : 'ran', hasdone : 'run', isdoing : 'running'},
            'rush' : {todo : 'rush', nowdoes : 'rushes', yesterdaydid : 'rushed', hasdone : 'rushed', isdoing : 'rushing'},
            'sabotage' : {todo : 'sabotage', nowdoes : 'sabotages', yesterdaydid : 'sabotaged', hasdone : 'sabotaged', isdoing : 'sabotaging'},
            'sack' : {todo : 'sack', nowdoes : 'sacks', yesterdaydid : 'sacked', hasdone : 'sacked', isdoing : 'sacking'},
            'sacrifice' : {todo : 'sacrifice', nowdoes : 'sacrifices', yesterdaydid : 'sacrificed', hasdone : 'sacrificed', isdoing : 'sacrificing'},
            'sadden' : {todo : 'sadden', nowdoes : 'saddens', yesterdaydid : 'saddened', hasdone : 'saddened', isdoing : 'saddening'},
            'saddle' : {todo : 'saddle', nowdoes : 'saddles', yesterdaydid : 'saddled', hasdone : 'saddled', isdoing : 'saddling'},
            'sag' : {todo : 'sag', nowdoes : 'sags', yesterdaydid : 'sagged', hasdone : 'sagged', isdoing : 'sagging'},
            'sail' : {todo : 'sail', nowdoes : 'sails', yesterdaydid : 'sailed', hasdone : 'sailed', isdoing : 'sailing'},
            'sally' : {todo : 'sally', nowdoes : 'sallies', yesterdaydid : 'sallied', hasdone : 'sallied', isdoing : 'sallying'},
            'salute' : {todo : 'salute', nowdoes : 'salutes', yesterdaydid : 'saluted', hasdone : 'saluted', isdoing : 'saluting'},
            'salvage' : {todo : 'salvage', nowdoes : 'salvages', yesterdaydid : 'salvaged', hasdone : 'salvaged', isdoing : 'salvaging'},
            'salve' : {todo : 'salve', nowdoes : 'salves', yesterdaydid : 'salved', hasdone : 'salved', isdoing : 'salving'},
            'sample' : {todo : 'sample', nowdoes : 'samples', yesterdaydid : 'sampled', hasdone : 'sampled', isdoing : 'sampling'},
            'sanctify' : {todo : 'sanctify', nowdoes : 'sanctifies', yesterdaydid : 'sanctified', hasdone : 'sanctified', isdoing : 'sanctifying'},
            'sanction' : {todo : 'sanction', nowdoes : 'sanctions', yesterdaydid : 'sanctioned', hasdone : 'sanctioned', isdoing : 'sanctioning'},
            'sap' : {todo : 'sap', nowdoes : 'saps', yesterdaydid : 'sapped', hasdone : 'sapped', isdoing : 'sapping'},
            'saponify' : {todo : 'saponify', nowdoes : 'saponifies', yesterdaydid : 'saponified', hasdone : 'saponified', isdoing : 'saponifying'},
            'sash' : {todo : 'sash', nowdoes : 'sashes', yesterdaydid : 'sashed', hasdone : 'sashed', isdoing : 'sashing'},
            'sashay' : {todo : 'sashay', nowdoes : 'sashays', yesterdaydid : 'sashayed', hasdone : 'sashayed', isdoing : 'sashaying'},
            'sass' : {todo : 'sass', nowdoes : 'sasses', yesterdaydid : 'sassed', hasdone : 'sassed', isdoing : 'sassing'},
            'sate' : {todo : 'sate', nowdoes : 'sates', yesterdaydid : 'sated', hasdone : 'sated', isdoing : 'sating'},
            'satiate' : {todo : 'satiate', nowdoes : 'satiates', yesterdaydid : 'satiated', hasdone : 'satiated', isdoing : 'satiating'},
            'satirise' : {todo : 'satirise', nowdoes : 'satirises', yesterdaydid : 'satirised', hasdone : 'satirised', isdoing : 'satirising'},
            'satisfy' : {todo : 'satisfy', nowdoes : 'satisfies', yesterdaydid : 'satisfied', hasdone : 'satisfied', isdoing : 'satisfying'},
            'saturate' : {todo : 'saturate', nowdoes : 'saturates', yesterdaydid : 'saturated', hasdone : 'saturated', isdoing : 'saturating'},
            'saunter' : {todo : 'saunter', nowdoes : 'saunters', yesterdaydid : 'sauntered', hasdone : 'sauntered', isdoing : 'sauntering'},
            'save' : {todo : 'save', nowdoes : 'saves', yesterdaydid : 'saved', hasdone : 'saved', isdoing : 'saving'},
            'savor' : {todo : 'savor', nowdoes : 'savors', yesterdaydid : 'savored', hasdone : 'savored', isdoing : 'savoring'},
            'savvy' : {todo : 'savvy', nowdoes : 'savvies', yesterdaydid : 'savvied', hasdone : 'savvied', isdoing : 'savvying'},
            'saw' : {todo : 'saw', nowdoes : 'saws', yesterdaydid : 'sawed', hasdone : 'sawn', isdoing : 'sawing'},
            'say' : {todo : 'say', nowdoes : 'says', yesterdaydid : 'said', hasdone : 'said', isdoing : 'saying'},
            'scab' : {todo : 'scab', nowdoes : 'scabs', yesterdaydid : 'scabbed', hasdone : 'scabbed', isdoing : 'scabbing'},
            'scabble' : {todo : 'scabble', nowdoes : 'scabbles', yesterdaydid : 'scabbled', hasdone : 'scabbled', isdoing : 'scabbling'},
            'scald' : {todo : 'scald', nowdoes : 'scalds', yesterdaydid : 'scalded', hasdone : 'scalded', isdoing : 'scalding'},
            'scale' : {todo : 'scale', nowdoes : 'scales', yesterdaydid : 'scaled', hasdone : 'scaled', isdoing : 'scaling'},
            'scam' : {todo : 'scam', nowdoes : 'scams', yesterdaydid : 'scammed', hasdone : 'scammed', isdoing : 'scamming'},
            'scan' : {todo : 'scan', nowdoes : 'scans', yesterdaydid : 'scanned', hasdone : 'scanned', isdoing : 'scanning'},
            'scant' : {todo : 'scant', nowdoes : 'scants', yesterdaydid : 'scanted', hasdone : 'scanted', isdoing : 'scanting'},
            'scar' : {todo : 'scar', nowdoes : 'scars', yesterdaydid : 'scarred', hasdone : 'scarred', isdoing : 'scarring'},
            'scare' : {todo : 'scare', nowdoes : 'scares', yesterdaydid : 'scared', hasdone : 'scared', isdoing : 'scaring'},
            'scarify' : {todo : 'scarify', nowdoes : 'scarifies', yesterdaydid : 'scarified', hasdone : 'scarified', isdoing : 'scarifying'},
            'scarp' : {todo : 'scarp', nowdoes : 'scarps', yesterdaydid : 'scarped', hasdone : 'scarped', isdoing : 'scarping'},
            'scat' : {todo : 'scat', nowdoes : 'scats', yesterdaydid : 'scatted', hasdone : 'scatted', isdoing : 'scatting'},
            'scatter' : {todo : 'scatter', nowdoes : 'scatters', yesterdaydid : 'scattered', hasdone : 'scattered', isdoing : 'scattering'},
            'scold' : {todo : 'scold', nowdoes : 'scolds', yesterdaydid : 'scolded', hasdone : 'scolded', isdoing : 'scolding'},
            'scorch' : {todo : 'scorch', nowdoes : 'scorches', yesterdaydid : 'scorched', hasdone : 'scorched', isdoing : 'scorching'},
            'scowl' : {todo : 'scowl', nowdoes : 'scowls', yesterdaydid : 'scowled', hasdone : 'scowled', isdoing : 'scowling'},
            'scrawl' : {todo : 'scrawl', nowdoes : 'scrawls', yesterdaydid : 'scrawled', hasdone : 'scrawled', isdoing : 'scrawling'},
            'scream' : {todo : 'scream', nowdoes : 'screams', yesterdaydid : 'screamed', hasdone : 'screamed', isdoing : 'screaming'},
            'screw' : {todo : 'screw', nowdoes : 'screws', yesterdaydid : 'screwed', hasdone : 'screwed', isdoing : 'screwing'},
            'scrub' : {todo : 'scrub', nowdoes : 'scrubs', yesterdaydid : 'scrubbed', hasdone : 'scrubbed', isdoing : 'scrubbing'},
            'search' : {todo : 'search', nowdoes : 'searches', yesterdaydid : 'searched', hasdone : 'searched', isdoing : 'searching'},
            'seat' : {todo : 'seat', nowdoes : 'seats', yesterdaydid : 'seated', hasdone : 'seated', isdoing : 'seating'},
            'secure' : {todo : 'secure', nowdoes : 'secures', yesterdaydid : 'secured', hasdone : 'secured', isdoing : 'securing'},
            'see' : {todo : 'see', nowdoes : 'sees', yesterdaydid : 'saw', hasdone : 'seen', isdoing : 'seeing'},
            'seek' : {todo : 'seek', nowdoes : 'seeks', yesterdaydid : 'sought', hasdone : 'sought', isdoing : 'seeking'},
            'seem' : {todo : 'seem', nowdoes : 'seems', yesterdaydid : 'seemed', hasdone : 'seemed', isdoing : 'seeming'},
            'seize' : {todo : 'seize', nowdoes : 'seizes', yesterdaydid : 'seized', hasdone : 'seized', isdoing : 'seizing'},
            'select' : {todo : 'select', nowdoes : 'selects', yesterdaydid : 'selected', hasdone : 'selected', isdoing : 'selecting'},
            'sell' : {todo : 'sell', nowdoes : 'sells', yesterdaydid : 'sold', hasdone : 'sold', isdoing : 'selling'},
            'send' : {todo : 'send', nowdoes : 'sends', yesterdaydid : 'sent', hasdone : 'sent', isdoing : 'sending'},
            'sentence' : {todo : 'sentence', nowdoes : 'sentences', yesterdaydid : 'sentenced', hasdone : 'sentenced', isdoing : 'sentencing'},
            'separate' : {todo : 'separate', nowdoes : 'separates', yesterdaydid : 'separated', hasdone : 'separated', isdoing : 'separating'},
            'set' : {todo : 'set', nowdoes : 'sets', yesterdaydid : 'set', hasdone : 'set', isdoing : 'setting'},
            'sever' : {todo : 'sever', nowdoes : 'severs', yesterdaydid : 'severed', hasdone : 'severed', isdoing : 'severing'},
            'sew' : {todo : 'sew', nowdoes : 'sews', yesterdaydid : 'sewed', hasdone : 'sewn', isdoing : 'sewing'},
            'shake' : {todo : 'shake', nowdoes : 'shakes', yesterdaydid : 'shook', hasdone : 'shaken', isdoing : 'shaking'},
            'shape' : {todo : 'shape', nowdoes : 'shapes', yesterdaydid : 'shaped', hasdone : 'shaped', isdoing : 'shaping'},
            'share' : {todo : 'share', nowdoes : 'shares', yesterdaydid : 'shared', hasdone : 'shared', isdoing : 'sharing'},
            'shatter' : {todo : 'shatter', nowdoes : 'shatters', yesterdaydid : 'shattered', hasdone : 'shattered', isdoing : 'shattering'},
            'shave' : {todo : 'shave', nowdoes : 'shaves', yesterdaydid : 'shove', hasdone : 'shaven', isdoing : 'shaving'},
            'shear' : {todo : 'shear', nowdoes : 'shears', yesterdaydid : 'shore', hasdone : 'shorn', isdoing : 'shearing'},
            'shed' : {todo : 'shed', nowdoes : 'sheds', yesterdaydid : 'shed', hasdone : 'shed', isdoing : 'shedding'},
            'shine' : {todo : 'shine', nowdoes : 'shines', yesterdaydid : 'shone', hasdone : 'shone', isdoing : 'shining'},
            'shirk' : {todo : 'shirk', nowdoes : 'shirks', yesterdaydid : 'shirked', hasdone : 'shirked', isdoing : 'shirking'},
            'shit' : {todo : 'shit', nowdoes : 'shits', yesterdaydid : 'shit', hasdone : 'shit', isdoing : 'shitting'},
            'shiver' : {todo : 'shiver', nowdoes : 'shivers', yesterdaydid : 'shivered', hasdone : 'shivered', isdoing : 'shivering'},
            'shock' : {todo : 'shock', nowdoes : 'shocks', yesterdaydid : 'shocked', hasdone : 'shocked', isdoing : 'shocking'},
            'shoe' : {todo : 'shoe', nowdoes : 'shoes', yesterdaydid : 'shod', hasdone : 'shod', isdoing : 'shoeing'},
            'shoot' : {todo : 'shoot', nowdoes : 'shoots', yesterdaydid : 'shot', hasdone : 'shot', isdoing : 'shooting'},
            'shorten' : {todo : 'shorten', nowdoes : 'shortens', yesterdaydid : 'shortened', hasdone : 'shortened', isdoing : 'shortening'},
            'shout' : {todo : 'shout', nowdoes : 'shouts', yesterdaydid : 'shouted', hasdone : 'shouted', isdoing : 'shouting'},
            'show' : {todo : 'show', nowdoes : 'shows', yesterdaydid : 'showed', hasdone : 'shown', isdoing : 'showing'},
            'shrink' : {todo : 'shrink', nowdoes : 'shrinks', yesterdaydid : 'shrank', hasdone : 'shrunk', isdoing : 'shrinking'},
            'shun' : {todo : 'shun', nowdoes : 'shuns', yesterdaydid : 'shunned', hasdone : 'shunned', isdoing : 'shunning'},
            'shut' : {todo : 'shut', nowdoes : 'shuts', yesterdaydid : 'shut', hasdone : 'shut', isdoing : 'shutting'},
            'sight' : {todo : 'sight', nowdoes : 'sights', yesterdaydid : 'sighted', hasdone : 'sighted', isdoing : 'sighting'},
            'signal' : {todo : 'signal', nowdoes : 'signals', yesterdaydid : 'signalled', hasdone : 'signalled', isdoing : 'signalling'},
            'signify' : {todo : 'signify', nowdoes : 'signifies', yesterdaydid : 'signified', hasdone : 'signified', isdoing : 'signifying'},
            'sing' : {todo : 'sing', nowdoes : 'sings', yesterdaydid : 'sang', hasdone : 'sung', isdoing : 'singing'},
            'sink' : {todo : 'sink', nowdoes : 'sinks', yesterdaydid : 'sank', hasdone : 'sunk', isdoing : 'sinking'},
            'sip' : {todo : 'sip', nowdoes : 'sips', yesterdaydid : 'sipped', hasdone : 'sipped', isdoing : 'sipping'},
            'sit' : {todo : 'sit', nowdoes : 'sits', yesterdaydid : 'sat', hasdone : 'sat', isdoing : 'sitting'},
            'ski' : {todo : 'ski', nowdoes : 'skis', yesterdaydid : 'skied', hasdone : 'skied', isdoing : 'skiing'},
            'skid' : {todo : 'skid', nowdoes : 'skids', yesterdaydid : 'skidded', hasdone : 'skidded', isdoing : 'skidding'},
            'slam' : {todo : 'slam', nowdoes : 'slams', yesterdaydid : 'slammed', hasdone : 'slammed', isdoing : 'slamming'},
            'slay' : {todo : 'slay', nowdoes : 'slays', yesterdaydid : 'slew', hasdone : 'slain', isdoing : 'slaying'},
            'sleep' : {todo : 'sleep', nowdoes : 'sleeps', yesterdaydid : 'slept', hasdone : 'slept', isdoing : 'sleeping'},
            'slide' : {todo : 'slide', nowdoes : 'slides', yesterdaydid : 'slid', hasdone : 'slid/slide', isdoing : 'sliding'},
            'slim' : {todo : 'slim', nowdoes : 'slims', yesterdaydid : 'slimmed', hasdone : 'slimmed', isdoing : 'slimming'},
            'sling' : {todo : 'sling', nowdoes : 'slings', yesterdaydid : 'slung', hasdone : 'slung', isdoing : 'slinging'},
            'slink' : {todo : 'slink', nowdoes : 'slinks', yesterdaydid : 'slunk', hasdone : 'slunk', isdoing : 'slinking'},
            'slip' : {todo : 'slip', nowdoes : 'slips', yesterdaydid : 'slipped', hasdone : 'slipped', isdoing : 'slipping'},
            'slit' : {todo : 'slit', nowdoes : 'slits', yesterdaydid : 'slit', hasdone : 'slit', isdoing : 'slitting'},
            'smash' : {todo : 'smash', nowdoes : 'smashes', yesterdaydid : 'smashed', hasdone : 'smashed', isdoing : 'smashing'},
            'smell' : {todo : 'smell', nowdoes : 'smells', yesterdaydid : 'smelt', hasdone : 'smelt', isdoing : 'smelling'},
            'smile' : {todo : 'smile', nowdoes : 'smiles', yesterdaydid : 'smiled', hasdone : 'smiled', isdoing : 'smiling'},
            'smite' : {todo : 'smite', nowdoes : 'smites', yesterdaydid : 'smote', hasdone : 'smitten', isdoing : 'smiting'},
            'smooth' : {todo : 'smooth', nowdoes : 'smoothes', yesterdaydid : 'smoothed', hasdone : 'smoothed', isdoing : 'smoothing'},
            'smother' : {todo : 'smother', nowdoes : 'smothers', yesterdaydid : 'smothered', hasdone : 'smothered', isdoing : 'smothering'},
            'snap' : {todo : 'snap', nowdoes : 'snaps', yesterdaydid : 'snapped', hasdone : 'snapped', isdoing : 'snapping'},
            'snatch' : {todo : 'snatch', nowdoes : 'snatches', yesterdaydid : 'snatched', hasdone : 'snatched', isdoing : 'snatching'},
            'sneak' : {todo : 'sneak', nowdoes : 'sneaks', yesterdaydid : 'snuck', hasdone : 'snuck', isdoing : 'sneaking'},
            'sneeze' : {todo : 'sneeze', nowdoes : 'sneezes', yesterdaydid : 'sneezed', hasdone : 'sneezed', isdoing : 'sneezing'},
            'sniff' : {todo : 'sniff', nowdoes : 'sniffs', yesterdaydid : 'sniffed', hasdone : 'sniffed', isdoing : 'sniffing'},
            'soar' : {todo : 'soar', nowdoes : 'soars', yesterdaydid : 'soared', hasdone : 'soared', isdoing : 'soaring'},
            'sob' : {todo : 'sob', nowdoes : 'sobs', yesterdaydid : 'sobbed', hasdone : 'sobbed', isdoing : 'sobbing'},
            'solicit' : {todo : 'solicit', nowdoes : 'solicits', yesterdaydid : 'solicited', hasdone : 'solicited', isdoing : 'soliciting'},
            'solve' : {todo : 'solve', nowdoes : 'solves', yesterdaydid : 'solved', hasdone : 'solved', isdoing : 'solving'},
            'soothe' : {todo : 'soothe', nowdoes : 'soothes', yesterdaydid : 'soothed', hasdone : 'soothed', isdoing : 'soothing'},
            'sort' : {todo : 'sort', nowdoes : 'sorts', yesterdaydid : 'sorted', hasdone : 'sorted', isdoing : 'sorting'},
            'sow' : {todo : 'sow', nowdoes : 'sows', yesterdaydid : 'sowed', hasdone : 'sowed', isdoing : 'sowing'},
            'sparkle' : {todo : 'sparkle', nowdoes : 'sparkles', yesterdaydid : 'sparkled', hasdone : 'sparkled', isdoing : 'sparkling'},
            'speak' : {todo : 'speak', nowdoes : 'speaks', yesterdaydid : 'spoke', hasdone : 'spoken', isdoing : 'speaking'},
            'speed' : {todo : 'speed', nowdoes : 'speeds', yesterdaydid : 'sped', hasdone : 'sped', isdoing : 'speeding'},
            'spell' : {todo : 'spell', nowdoes : 'spells', yesterdaydid : 'spelt', hasdone : 'spelt', isdoing : 'spelling'},
            'spend' : {todo : 'spend', nowdoes : 'spends', yesterdaydid : 'spent', hasdone : 'spent', isdoing : 'spending'},
            'spill' : {todo : 'spill', nowdoes : 'spills', yesterdaydid : 'spilt', hasdone : 'spilt', isdoing : 'spilling'},
            'spin' : {todo : 'spin', nowdoes : 'spins', yesterdaydid : 'span/spun', hasdone : 'spun', isdoing : 'spinning'},
            'spit' : {todo : 'spit', nowdoes : 'spits', yesterdaydid : 'spat/spit', hasdone : 'spat/spit', isdoing : 'spitting'},
            'split' : {todo : 'split', nowdoes : 'splits', yesterdaydid : 'split', hasdone : 'split', isdoing : 'splitting'},
            'spoil' : {todo : 'spoil', nowdoes : 'spoils', yesterdaydid : 'spoilt', hasdone : 'spoilt', isdoing : 'spoiling'},
            'spray' : {todo : 'spray', nowdoes : 'sprays', yesterdaydid : 'sprayed', hasdone : 'sprayed', isdoing : 'spraying'},
            'spread' : {todo : 'spread', nowdoes : 'spreads', yesterdaydid : 'spread', hasdone : 'spread', isdoing : 'spreading'},
            'spring' : {todo : 'spring', nowdoes : 'springs', yesterdaydid : 'sprang', hasdone : 'sprung', isdoing : 'springing'},
            'sprout' : {todo : 'sprout', nowdoes : 'sprouts', yesterdaydid : 'sprouted', hasdone : 'sprouted', isdoing : 'sprouting'},
            'squeeze' : {todo : 'squeeze', nowdoes : 'squeezes', yesterdaydid : 'squeezed', hasdone : 'squeezed', isdoing : 'squeezing'},
            'stand' : {todo : 'stand', nowdoes : 'stands', yesterdaydid : 'stood', hasdone : 'stood', isdoing : 'standing'},
            'stare' : {todo : 'stare', nowdoes : 'stares', yesterdaydid : 'stared', hasdone : 'stared', isdoing : 'staring'},
            'start' : {todo : 'start', nowdoes : 'starts', yesterdaydid : 'started', hasdone : 'started', isdoing : 'starting'},
            'state' : {todo : 'state', nowdoes : 'states', yesterdaydid : 'stated', hasdone : 'stated', isdoing : 'stating'},
            'stay' : {todo : 'stay', nowdoes : 'stays', yesterdaydid : 'stayed', hasdone : 'stayed', isdoing : 'staying'},
            'steal' : {todo : 'steal', nowdoes : 'steals', yesterdaydid : 'stole', hasdone : 'stolen', isdoing : 'stealing'},
            'steep' : {todo : 'steep', nowdoes : 'steeps', yesterdaydid : 'steeped', hasdone : 'steeped', isdoing : 'steeping'},
            'stem' : {todo : 'stem', nowdoes : 'stems', yesterdaydid : 'stemmed', hasdone : 'stemmed', isdoing : 'stemming'},
            'step' : {todo : 'step', nowdoes : 'steps', yesterdaydid : 'stepped', hasdone : 'stepped', isdoing : 'stepping'},
            'sterilize' : {todo : 'sterilize', nowdoes : 'sterilizes', yesterdaydid : 'sterilized', hasdone : 'sterilized', isdoing : 'sterilizing'},
            'stick' : {todo : 'stick', nowdoes : 'sticks', yesterdaydid : 'stuck', hasdone : 'stuck', isdoing : 'sticking'},
            'stimulate' : {todo : 'stimulate', nowdoes : 'stimulates', yesterdaydid : 'stimulated', hasdone : 'stimulated', isdoing : 'stimulating'},
            'sting' : {todo : 'sting', nowdoes : 'stings', yesterdaydid : 'stung', hasdone : 'stung', isdoing : 'stinging'},
            'stink' : {todo : 'stink', nowdoes : 'stinks', yesterdaydid : 'stank', hasdone : 'stunk', isdoing : 'stinking'},
            'stir' : {todo : 'stir', nowdoes : 'stirs', yesterdaydid : 'stirred', hasdone : 'stirred', isdoing : 'stirring'},
            'stitch' : {todo : 'stitch', nowdoes : 'stitches', yesterdaydid : 'stitched', hasdone : 'stitched', isdoing : 'stitching'},
            'stoop' : {todo : 'stoop', nowdoes : 'stoops', yesterdaydid : 'stooped', hasdone : 'stooped', isdoing : 'stooping'},
            'stop' : {todo : 'stop', nowdoes : 'stops', yesterdaydid : 'stopped', hasdone : 'stopped', isdoing : 'stopping'},
            'store' : {todo : 'store', nowdoes : 'stores', yesterdaydid : 'stored', hasdone : 'stored', isdoing : 'storing'},
            'strain' : {todo : 'strain', nowdoes : 'strains', yesterdaydid : 'strained', hasdone : 'strained', isdoing : 'straining'},
            'stray' : {todo : 'stray', nowdoes : 'strays', yesterdaydid : 'strayed', hasdone : 'strayed', isdoing : 'straying'},
            'stress' : {todo : 'stress', nowdoes : 'stresses', yesterdaydid : 'stressed', hasdone : 'stressed', isdoing : 'stressing'},
            'stretch' : {todo : 'stretch', nowdoes : 'stretches', yesterdaydid : 'stretched', hasdone : 'stretched', isdoing : 'stretching'},
            'strew' : {todo : 'strew', nowdoes : 'strews', yesterdaydid : 'strewed', hasdone : 'strewn', isdoing : 'strewing'},
            'stride' : {todo : 'stride', nowdoes : 'strides', yesterdaydid : 'strode', hasdone : 'stridden', isdoing : 'striding'},
            'strike' : {todo : 'strike', nowdoes : 'strikes', yesterdaydid : 'struck', hasdone : 'struck/stricken', isdoing : 'striking'},
            'string' : {todo : 'string', nowdoes : 'strings', yesterdaydid : 'strung', hasdone : 'strung', isdoing : 'stringing'},
            'strive' : {todo : 'strive', nowdoes : 'strives', yesterdaydid : 'strove', hasdone : 'striven', isdoing : 'striving'},
            'study' : {todo : 'study', nowdoes : 'studies', yesterdaydid : 'studied', hasdone : 'studied', isdoing : 'studying'},
            'submit' : {todo : 'submit', nowdoes : 'submits', yesterdaydid : 'submitted', hasdone : 'submitted', isdoing : 'submitting'},
            'subscribe' : {todo : 'subscribe', nowdoes : 'subscribes', yesterdaydid : 'subscribed', hasdone : 'subscribed', isdoing : 'subscribing'},
            'subtract' : {todo : 'subtract', nowdoes : 'subtracts', yesterdaydid : 'subtracted', hasdone : 'subtracted', isdoing : 'subtracting'},
            'succeed' : {todo : 'succeed', nowdoes : 'succeeds', yesterdaydid : 'succeeded', hasdone : 'succeeded', isdoing : 'succeeding'},
            'suck' : {todo : 'suck', nowdoes : 'sucks', yesterdaydid : 'sucked', hasdone : 'sucked', isdoing : 'sucking'},
            'suffer' : {todo : 'suffer', nowdoes : 'suffers', yesterdaydid : 'suffered', hasdone : 'suffered', isdoing : 'suffering'},
            'suggest' : {todo : 'suggest', nowdoes : 'suggests', yesterdaydid : 'suggested', hasdone : 'suggested', isdoing : 'suggesting'},
            'summon' : {todo : 'summon', nowdoes : 'summons', yesterdaydid : 'summoned', hasdone : 'summoned', isdoing : 'summoning'},
            'supply' : {todo : 'supply', nowdoes : 'supplies', yesterdaydid : 'supplied', hasdone : 'supplied', isdoing : 'supplying'},
            'support' : {todo : 'support', nowdoes : 'supports', yesterdaydid : 'supported', hasdone : 'supported', isdoing : 'supporting'},
            'suppose' : {todo : 'suppose', nowdoes : 'supposes', yesterdaydid : 'supposed', hasdone : 'supposed', isdoing : 'supposing'},
            'surge' : {todo : 'surge', nowdoes : 'surges', yesterdaydid : 'surged', hasdone : 'surged', isdoing : 'surging'},
            'surmise' : {todo : 'surmise', nowdoes : 'surmises', yesterdaydid : 'surmised', hasdone : 'surmised', isdoing : 'surmising'},
            'surpass' : {todo : 'surpass', nowdoes : 'surpasses', yesterdaydid : 'surpassed', hasdone : 'surpassed', isdoing : 'surpassing'},
            'surround' : {todo : 'surround', nowdoes : 'surrounds', yesterdaydid : 'surrounded', hasdone : 'surrounded', isdoing : 'surrounding'},
            'survey' : {todo : 'survey', nowdoes : 'surveys', yesterdaydid : 'surveyed', hasdone : 'surveyed', isdoing : 'surveying'},
            'survive' : {todo : 'survive', nowdoes : 'survives', yesterdaydid : 'survived', hasdone : 'survived', isdoing : 'surviving'},
            'swallow' : {todo : 'swallow', nowdoes : 'swallows', yesterdaydid : 'swallowed', hasdone : 'swallowed', isdoing : 'swallowing'},
            'sway' : {todo : 'sway', nowdoes : 'sways', yesterdaydid : 'swayed', hasdone : 'swayed', isdoing : 'swaying'},
            'swear' : {todo : 'swear', nowdoes : 'swears', yesterdaydid : 'swore', hasdone : 'sworn', isdoing : 'swearing'},
            'sweat' : {todo : 'sweat', nowdoes : 'sweats', yesterdaydid : 'sweat', hasdone : 'sweat', isdoing : 'sweating'},
            'sweep' : {todo : 'sweep', nowdoes : 'sweeps', yesterdaydid : 'swept', hasdone : 'swept', isdoing : 'sweeping'},
            'swell' : {todo : 'swell', nowdoes : 'swells', yesterdaydid : 'swelled', hasdone : 'swollen', isdoing : 'swelling'},
            'swim' : {todo : 'swim', nowdoes : 'swims', yesterdaydid : 'swam', hasdone : 'swum', isdoing : 'swimming'},
            'swing' : {todo : 'swing', nowdoes : 'swings', yesterdaydid : 'swung', hasdone : 'swung', isdoing : 'swinging'},
            'swot' : {todo : 'swot', nowdoes : 'swots', yesterdaydid : 'swotted', hasdone : 'swotted', isdoing : 'swotting'},
            'take' : {todo : 'take', nowdoes : 'takes', yesterdaydid : 'took', hasdone : 'taken', isdoing : 'taking'},
            'talk' : {todo : 'talk', nowdoes : 'talks', yesterdaydid : 'talked', hasdone : 'talked', isdoing : 'talking'},
            'tap' : {todo : 'tap', nowdoes : 'taps', yesterdaydid : 'tapped', hasdone : 'tapped', isdoing : 'tapping'},
            'taste' : {todo : 'taste', nowdoes : 'tastes', yesterdaydid : 'tasted', hasdone : 'tasted', isdoing : 'tasting'},
            'tax' : {todo : 'tax', nowdoes : 'taxes', yesterdaydid : 'taxed', hasdone : 'taxed', isdoing : 'taxing'},
            'teach' : {todo : 'teach', nowdoes : 'teaches', yesterdaydid : 'taught', hasdone : 'taught', isdoing : 'teaching'},
            'tear' : {todo : 'tear', nowdoes : 'tears', yesterdaydid : 'tore', hasdone : 'torn', isdoing : 'tearing'},
            'tee' : {todo : 'tee', nowdoes : 'tees', yesterdaydid : 'teed', hasdone : 'teed', isdoing : 'teeing'},
            'tell' : {todo : 'tell', nowdoes : 'tells', yesterdaydid : 'told', hasdone : 'told', isdoing : 'telling'},
            'tempt' : {todo : 'tempt', nowdoes : 'tempts', yesterdaydid : 'tempted', hasdone : 'tempted', isdoing : 'tempting'},
            'tend' : {todo : 'tend', nowdoes : 'tends', yesterdaydid : 'tended', hasdone : 'tended', isdoing : 'tending'},
            'terminate' : {todo : 'terminate', nowdoes : 'terminates', yesterdaydid : 'terminated', hasdone : 'terminated', isdoing : 'terminating'},
            'terrify' : {todo : 'terrify', nowdoes : 'terrifies', yesterdaydid : 'terrified', hasdone : 'terrified', isdoing : 'terrifying'},
            'test' : {todo : 'test', nowdoes : 'tests', yesterdaydid : 'tested', hasdone : 'tested', isdoing : 'testing'},
            'thank' : {todo : 'thank', nowdoes : 'thanks', yesterdaydid : 'thanked', hasdone : 'thanked', isdoing : 'thanking'},
            'think' : {todo : 'think', nowdoes : 'thinks', yesterdaydid : 'thought', hasdone : 'thought', isdoing : 'thinking'},
            'thrive' : {todo : 'thrive', nowdoes : 'thrives', yesterdaydid : 'throve', hasdone : 'thriven', isdoing : 'thriving'},
            'throw' : {todo : 'throw', nowdoes : 'throws', yesterdaydid : 'threw', hasdone : 'thrown', isdoing : 'throwing'},
            'thrust' : {todo : 'thrust', nowdoes : 'thrusts', yesterdaydid : 'thrust', hasdone : 'thrust', isdoing : 'thrusting'},
            'thump' : {todo : 'thump', nowdoes : 'thumps', yesterdaydid : 'thumped', hasdone : 'thumped', isdoing : 'thumping'},
            'tie' : {todo : 'tie', nowdoes : 'ties', yesterdaydid : 'tied', hasdone : 'tied', isdoing : 'tying'},
            'tire' : {todo : 'tire', nowdoes : 'tires', yesterdaydid : 'tired', hasdone : 'tired', isdoing : 'tiring'},
            'toss' : {todo : 'toss', nowdoes : 'tosses', yesterdaydid : 'tossed', hasdone : 'tossed', isdoing : 'tossing'},
            'touch' : {todo : 'touch', nowdoes : 'touches', yesterdaydid : 'touched', hasdone : 'touched', isdoing : 'touching'},
            'train' : {todo : 'train', nowdoes : 'trains', yesterdaydid : 'trained', hasdone : 'trained', isdoing : 'training'},
            'trample' : {todo : 'trample', nowdoes : 'tramples', yesterdaydid : 'trampled', hasdone : 'trampled', isdoing : 'trampling'},
            'transfer' : {todo : 'transfer', nowdoes : 'transfers', yesterdaydid : 'transferred', hasdone : 'transferred', isdoing : 'transferring'},
            'transform' : {todo : 'transform', nowdoes : 'transforms', yesterdaydid : 'transformed', hasdone : 'transformed', isdoing : 'transforming'},
            'translate' : {todo : 'translate', nowdoes : 'translates', yesterdaydid : 'translated', hasdone : 'translated', isdoing : 'translating'},
            'trap' : {todo : 'trap', nowdoes : 'traps', yesterdaydid : 'trapped', hasdone : 'trapped', isdoing : 'trapping'},
            'travel' : {todo : 'travel', nowdoes : 'travels', yesterdaydid : 'travelled', hasdone : 'travelled', isdoing : 'travelling'},
            'tread' : {todo : 'tread', nowdoes : 'treads', yesterdaydid : 'trod', hasdone : 'trodden', isdoing : 'treading'},
            'treasure' : {todo : 'treasure', nowdoes : 'treasures', yesterdaydid : 'treasured', hasdone : 'treasured', isdoing : 'treasuring'},
            'treat' : {todo : 'treat', nowdoes : 'treats', yesterdaydid : 'treated', hasdone : 'treated', isdoing : 'treating'},
            'tree' : {todo : 'tree', nowdoes : 'trees', yesterdaydid : 'treed', hasdone : 'treed', isdoing : 'treeing'},
            'tremble' : {todo : 'tremble', nowdoes : 'trembles', yesterdaydid : 'trembled', hasdone : 'trembled', isdoing : 'trembling'},
            'triumph' : {todo : 'triumph', nowdoes : 'triumphs', yesterdaydid : 'triumphed', hasdone : 'triumphed', isdoing : 'triumphing'},
            'trust' : {todo : 'trust', nowdoes : 'trusts', yesterdaydid : 'trusted', hasdone : 'trusted', isdoing : 'trusting'},
            'try' : {todo : 'try', nowdoes : 'tries', yesterdaydid : 'tried', hasdone : 'tried', isdoing : 'trying'},
            'turn' : {todo : 'turn', nowdoes : 'turns', yesterdaydid : 'turned', hasdone : 'turned', isdoing : 'turning'},
            'type' : {todo : 'type', nowdoes : 'types', yesterdaydid : 'typed', hasdone : 'typed', isdoing : 'typing'},
            'typeset' : {todo : 'typeset', nowdoes : 'typesets', yesterdaydid : 'typeset', hasdone : 'typeset', isdoing : 'typesetting'},
            'understand' : {todo : 'understand', nowdoes : 'understands', yesterdaydid : 'understood', hasdone : 'understood', isdoing : 'understanding'},
            'undo' : {todo : 'undo', nowdoes : 'undoes', yesterdaydid : 'undid', hasdone : 'undone', isdoing : 'undoing'},
            'uproot' : {todo : 'uproot', nowdoes : 'uproots', yesterdaydid : 'uprooted', hasdone : 'uprooted', isdoing : 'uprooting'},
            'upset' : {todo : 'upset', nowdoes : 'upsets', yesterdaydid : 'upset', hasdone : 'upset', isdoing : 'upsetting'},
            'urge' : {todo : 'urge', nowdoes : 'urges', yesterdaydid : 'urged', hasdone : 'urged', isdoing : 'urging'},
            'use' : {todo : 'use', nowdoes : 'uses', yesterdaydid : 'used', hasdone : 'used', isdoing : 'using'},
            'utter' : {todo : 'utter', nowdoes : 'utters', yesterdaydid : 'uttered', hasdone : 'uttered', isdoing : 'uttering'},
            'value' : {todo : 'value', nowdoes : 'values', yesterdaydid : 'valued', hasdone : 'valued', isdoing : 'valuing'},
            'vanish' : {todo : 'vanish', nowdoes : 'vanishes', yesterdaydid : 'vanished', hasdone : 'vanished', isdoing : 'vanishing'},
            'vary' : {todo : 'vary', nowdoes : 'varies', yesterdaydid : 'varied', hasdone : 'varied', isdoing : 'varying'},
            'verify' : {todo : 'verify', nowdoes : 'verifies', yesterdaydid : 'verified', hasdone : 'verified', isdoing : 'verifying'},
            'vex' : {todo : 'vex', nowdoes : 'vexes', yesterdaydid : 'vexed', hasdone : 'vexed', isdoing : 'vexing'},
            'vie' : {todo : 'vie', nowdoes : 'vies', yesterdaydid : 'vied', hasdone : 'vied', isdoing : 'vying'},
            'view' : {todo : 'view', nowdoes : 'views', yesterdaydid : 'viewed', hasdone : 'viewed', isdoing : 'viewing'},
            'violate' : {todo : 'violate', nowdoes : 'violates', yesterdaydid : 'violated', hasdone : 'violated', isdoing : 'violating'},
            'vomit' : {todo : 'vomit', nowdoes : 'vomits', yesterdaydid : 'vomited', hasdone : 'vomited', isdoing : 'vomiting'},
            'wake' : {todo : 'wake', nowdoes : 'wakes', yesterdaydid : 'woke', hasdone : 'woken', isdoing : 'waking'},
            'walk' : {todo : 'walk', nowdoes : 'walks', yesterdaydid : 'walked', hasdone : 'walked', isdoing : 'walking'},
            'wander' : {todo : 'wander', nowdoes : 'wanders', yesterdaydid : 'wandered', hasdone : 'wandered', isdoing : 'wandering'},
            'want' : {todo : 'want', nowdoes : 'wants', yesterdaydid : 'wanted', hasdone : 'wanted', isdoing : 'wanting'},
            'warn' : {todo : 'warn', nowdoes : 'warns', yesterdaydid : 'warned', hasdone : 'warned', isdoing : 'warning'},
            'waste' : {todo : 'waste', nowdoes : 'wastes', yesterdaydid : 'wasted', hasdone : 'wasted', isdoing : 'wasting'},
            'watch' : {todo : 'watch', nowdoes : 'watches', yesterdaydid : 'watched', hasdone : 'watched', isdoing : 'watching'},
            'water' : {todo : 'water', nowdoes : 'waters', yesterdaydid : 'watered', hasdone : 'watered', isdoing : 'watering'},
            'wave' : {todo : 'wave', nowdoes : 'waves', yesterdaydid : 'waved', hasdone : 'waved', isdoing : 'waving'},
            'wax' : {todo : 'wax', nowdoes : 'waxes', yesterdaydid : 'waxed', hasdone : 'waxed', isdoing : 'waxing'},
            'waylay' : {todo : 'waylay', nowdoes : 'waylays', yesterdaydid : 'waylaid', hasdone : 'waylaid', isdoing : 'waylaying'},
            'wear' : {todo : 'wear', nowdoes : 'wears', yesterdaydid : 'wore', hasdone : 'worn', isdoing : 'wearing'},
            'weave' : {todo : 'weave', nowdoes : 'weaves', yesterdaydid : 'wove', hasdone : 'woven', isdoing : 'weaving'},
            'wed' : {todo : 'wed', nowdoes : 'weds', yesterdaydid : 'wed', hasdone : 'wed', isdoing : 'wedding'},
            'weep' : {todo : 'weep', nowdoes : 'weeps', yesterdaydid : 'wept', hasdone : 'wept', isdoing : 'weeping'},
            'weigh' : {todo : 'weigh', nowdoes : 'weighs', yesterdaydid : 'weighed', hasdone : 'weighed', isdoing : 'weighing'},
            'welcome' : {todo : 'welcome', nowdoes : 'welcomes', yesterdaydid : 'welcomed', hasdone : 'welcomed', isdoing : 'welcoming'},
            'wend' : {todo : 'wend', nowdoes : 'wends', yesterdaydid : 'went', hasdone : 'went', isdoing : 'wending'},
            'wet' : {todo : 'wet', nowdoes : 'wets', yesterdaydid : 'wet', hasdone : 'wet', isdoing : 'wetting'},
            'whip' : {todo : 'whip', nowdoes : 'whips', yesterdaydid : 'whipped', hasdone : 'whipped', isdoing : 'whipping'},
            'whisper' : {todo : 'whisper', nowdoes : 'whispers', yesterdaydid : 'whispered', hasdone : 'whispered', isdoing : 'whispering'},
            'win' : {todo : 'win', nowdoes : 'wins', yesterdaydid : 'won', hasdone : 'won', isdoing : 'winning'},
            'wind' : {todo : 'wind', nowdoes : 'winds', yesterdaydid : 'wound', hasdone : 'wound', isdoing : 'winding'},
            'wish' : {todo : 'wish', nowdoes : 'wishes', yesterdaydid : 'wished', hasdone : 'wished', isdoing : 'wishing'},
            'withdraw' : {todo : 'withdraw', nowdoes : 'withdraws', yesterdaydid : 'withdrew', hasdone : 'withdrawn', isdoing : 'withdrawing'},
            'work' : {todo : 'work', nowdoes : 'works', yesterdaydid : 'worked', hasdone : 'worked', isdoing : 'working'},
            'worry' : {todo : 'worry', nowdoes : 'worries', yesterdaydid : 'worried', hasdone : 'worried', isdoing : 'worrying'},
            'worship' : {todo : 'worship', nowdoes : 'worships', yesterdaydid : 'worshipped', hasdone : 'worshipped', isdoing : 'worshipping'},
            'wring' : {todo : 'wring', nowdoes : 'wrings', yesterdaydid : 'wrung', hasdone : 'wrung', isdoing : 'wringing'},
            'write' : {todo : 'write', nowdoes : 'writes', yesterdaydid : 'wrote', hasdone : 'written', isdoing : 'writing'},
            'yawn' : {todo : 'yawn', nowdoes : 'yawns', yesterdaydid : 'yawned', hasdone : 'yawned', isdoing : 'yawning'},
            'yell' : {todo : 'yell', nowdoes : 'yells', yesterdaydid : 'yelled', hasdone : 'yelled', isdoing : 'yelling'},
            'yield' : {todo : 'yield', nowdoes : 'yields', yesterdaydid : 'yielded', hasdone : 'yielded', isdoing : 'yielding'},
            'zinc' : {todo : 'zinc', nowdoes : 'zincs', yesterdaydid : 'zincked', hasdone : 'zincked', isdoing : 'zincking'},
            'zoom' : {todo : 'zoom', nowdoes : 'zooms', yesterdaydid : 'zoomed', hasdone : 'zoomed', isdoing : 'zooming'}
          },
          ADJECTIVES : {
            'good' : {
              positive : 'good',
              comparative : 'better',
              superlative : 'best'
            },
            'bad' : {
              positive : 'bad',
              comparative : 'worse',
              superlative : 'worst'
            },
            'much' : {
              positive : 'much',
              comparative : 'more',
              superlative : 'most'
            },
              'abandoned': {
                  positive: 'abandoned',
                  comparative: 'more abandoned',
                  superlative: 'most abandoned'
              },
              'able': {
                  positive: 'able',
                  comparative: 'abler',
                  superlative: 'ablest'
              },
              'absolute': {
                  positive: 'absolute',
                  comparative: 'more absolute',
                  superlative: 'most absolute'
              },
              'academic': {
                  positive: 'academic',
                  comparative: 'more academic',
                  superlative: 'most academic'
              },
              'acceptable': {
                  positive: 'acceptable',
                  comparative: 'more acceptable',
                  superlative: 'most acceptable'
              },
              'acclaimed': {
                  positive: 'acclaimed',
                  comparative: 'more acclaimed',
                  superlative: 'most acclaimed'
              },
              'accomplished': {
                  positive: 'accomplished',
                  comparative: 'more accomplished',
                  superlative: 'most accomplished'
              },
              'accurate': {
                  positive: 'accurate',
                  comparative: 'more accurate',
                  superlative: 'most accurate'
              },
              'aching': {
                  positive: 'aching',
                  comparative: 'more aching',
                  superlative: 'most aching'
              },
              'acidic': {
                  positive: 'acidic',
                  comparative: 'more acidic',
                  superlative: 'most acidic'
              },
              'acrobatic': {
                  positive: 'acrobatic',
                  comparative: 'more acrobatic',
                  superlative: 'most acrobatic'
              },
              'active': {
                  positive: 'active',
                  comparative: 'more active',
                  superlative: 'most active'
              },
              'actual': {
                  positive: 'actual',
                  comparative: 'actual',
                  superlative: 'actual'
              },
              'adept': {
                  positive: 'adept',
                  comparative: 'more adept',
                  superlative: 'most adept'
              },
              'admirable': {
                  positive: 'admirable',
                  comparative: 'more admirable',
                  superlative: 'most admirable'
              },
              'admired': {
                  positive: 'admired',
                  comparative: 'more admired',
                  superlative: 'most admired'
              },
              'adolescent': {
                  positive: 'adolescent',
                  comparative: 'adolescent',
                  superlative: 'adolescent'
              },
              'adorable': {
                  positive: 'adorable',
                  comparative: 'more adorable',
                  superlative: 'most adorable'
              },
              'advanced': {
                  positive: 'advanced',
                  comparative: 'more advanced',
                  superlative: 'most advanced'
              },
              'adventurous': {
                  positive: 'adventurous',
                  comparative: 'more adventurous',
                  superlative: 'most adventurous'
              },
              'affectionate': {
                  positive: 'affectionate',
                  comparative: 'more affectionate',
                  superlative: 'most affectionate'
              },
              'afraid': {
                  positive: 'afraid',
                  comparative: 'more afraid',
                  superlative: 'most afraid'
              },
              'aged': {
                  positive: 'aged',
                  comparative: 'more aged',
                  superlative: 'most aged'
              },
              'aggressive': {
                  positive: 'aggressive',
                  comparative: 'more aggressive',
                  superlative: 'most aggressive'
              },
              'agile': {
                  positive: 'agile',
                  comparative: 'more agile',
                  superlative: 'most agile'
              },
              'agitated': {
                  positive: 'agitated',
                  comparative: 'more agitated',
                  superlative: 'most agitated'
              },
              'agonizing': {
                  positive: 'agonizing',
                  comparative: 'more agonizing',
                  superlative: 'most agonizing'
              },
              'agreeable': {
                  positive: 'agreeable',
                  comparative: 'more agreeable',
                  superlative: 'most agreeable'
              },
              'ajar': {
                  positive: 'ajar',
                  comparative: 'more ajar',
                  superlative: 'most ajar'
              },
              'alarmed': {
                  positive: 'alarmed',
                  comparative: 'alarmed',
                  superlative: 'alarmed'
              },
              'alarming': {
                  positive: 'alarming',
                  comparative: 'more alarming',
                  superlative: 'most alarming'
              },
              'alert': {
                  positive: 'alert',
                  comparative: 'more alert',
                  superlative: 'most alert'
              },
              'alienated': {
                  positive: 'alienated',
                  comparative: 'more alienated',
                  superlative: 'most alienated'
              },
              'alive': {
                  positive: 'alive',
                  comparative: 'more alive',
                  superlative: 'most alive'
              },
              'altruistic': {
                  positive: 'altruistic',
                  comparative: 'more altruistic',
                  superlative: 'most altruistic'
              },
              'amazing': {
                  positive: 'amazing',
                  comparative: 'more amazing',
                  superlative: 'most amazing'
              },
              'ambitious': {
                  positive: 'ambitious',
                  comparative: 'more ambitious',
                  superlative: 'most ambitious'
              },
              'ample': {
                  positive: 'ample',
                  comparative: 'ampler',
                  superlative: 'amplest'
              },
              'amused': {
                  positive: 'amused',
                  comparative: 'more amused',
                  superlative: 'most amused'
              },
              'amusing': {
                  positive: 'amusing',
                  comparative: 'more amusing',
                  superlative: 'most amusing'
              },
              'anchored': {
                  positive: 'anchored',
                  comparative: 'anchored',
                  superlative: 'anchored'
              },
              'ancient': {
                  positive: 'ancient',
                  comparative: 'more ancient',
                  superlative: 'most ancient'
              },
              'angelic': {
                  positive: 'angelic',
                  comparative: 'more angelic',
                  superlative: 'most angelic'
              },
              'angry': {
                  positive: 'angry',
                  comparative: 'angrier',
                  superlative: 'angriest'
              },
              'anguished': {
                  positive: 'anguished',
                  comparative: 'more anguished',
                  superlative: 'most anguished'
              },
              'animated': {
                  positive: 'animated',
                  comparative: 'more animated',
                  superlative: 'most animated'
              },
              'annual': {
                  positive: 'annual',
                  comparative: 'annual',
                  superlative: 'annual'
              },
              'antique': {
                  positive: 'antique',
                  comparative: 'antiquer',
                  superlative: 'antiquest'
              },
              'anxious': {
                  positive: 'anxious',
                  comparative: 'more anxious',
                  superlative: 'most anxious'
              },
              'apprehensive': {
                  positive: 'apprehensive',
                  comparative: 'more apprehensive',
                  superlative: 'most apprehensive'
              },
              'appropriate': {
                  positive: 'appropriate',
                  comparative: 'more appropriate',
                  superlative: 'most appropriate'
              },
              'apt': {
                  positive: 'apt',
                  comparative: 'more apt',
                  superlative: 'most apt'
              },
              'arctic': {
                  positive: 'arctic',
                  comparative: 'more arctic',
                  superlative: 'most arctic'
              },
              'arid': {
                  positive: 'arid',
                  comparative: 'more arid',
                  superlative: 'most arid'
              },
              'aromatic': {
                  positive: 'aromatic',
                  comparative: 'more aromatic',
                  superlative: 'most aromatic'
              },
              'artistic': {
                  positive: 'artistic',
                  comparative: 'more artistic',
                  superlative: 'most artistic'
              },
              'ashamed': {
                  positive: 'ashamed',
                  comparative: 'more ashamed',
                  superlative: 'most ashamed'
              },
              'assured': {
                  positive: 'assured',
                  comparative: 'more assured',
                  superlative: 'most assured'
              },
              'astonishing': {
                  positive: 'astonishing',
                  comparative: 'more astonishing',
                  superlative: 'most astonishing'
              },
              'athletic': {
                  positive: 'athletic',
                  comparative: 'more athletic',
                  superlative: 'most athletic'
              },
              'attached': {
                  positive: 'attached',
                  comparative: 'more attached',
                  superlative: 'most attached'
              },
              'attentive': {
                  positive: 'attentive',
                  comparative: 'more attentive',
                  superlative: 'most attentive'
              },
              'attractive': {
                  positive: 'attractive',
                  comparative: 'more attractive',
                  superlative: 'most attractive'
              },
              'austere': {
                  positive: 'austere',
                  comparative: 'more austere',
                  superlative: 'most austere'
              },
              'authentic': {
                  positive: 'authentic',
                  comparative: 'more authentic',
                  superlative: 'most authentic'
              },
              'authorized': {
                  positive: 'authorized',
                  comparative: 'authorized',
                  superlative: 'authorized'
              },
              'automatic': {
                  positive: 'automatic',
                  comparative: 'automatic',
                  superlative: 'automatic'
              },
              'aware': {
                  positive: 'aware',
                  comparative: 'more aware',
                  superlative: 'most aware'
              },
              'avaricious': {
                  positive: 'avaricious',
                  comparative: 'more avaricious',
                  superlative: 'most avaricious'
              },
              'average': {
                  positive: 'average',
                  comparative: 'more average',
                  superlative: 'most average'
              },
              'awesome': {
                  positive: 'awesome',
                  comparative: 'more awesome',
                  superlative: 'most awesome'
              },
              'awful': {
                  positive: 'awful',
                  comparative: 'more awful',
                  superlative: 'most awful'
              },
              'awkward': {
                  positive: 'awkward',
                  comparative: 'more awkward',
                  superlative: 'most awkward'
              },
              'babyish': {
                  positive: 'babyish',
                  comparative: 'more babyish',
                  superlative: 'most babyish'
              },
              'back': {
                  positive: 'back',
                  comparative: 'more back',
                  superlative: 'most back'
              },
              'baggy': {
                  positive: 'baggy',
                  comparative: 'baggier',
                  superlative: 'baggiest'
              },
              'bare': {
                  positive: 'bare',
                  comparative: 'barer',
                  superlative: 'barest'
              },
              'barren': {
                  positive: 'barren',
                  comparative: 'more barren',
                  superlative: 'most barren'
              },
              'basic': {
                  positive: 'basic',
                  comparative: 'more basic',
                  superlative: 'most basic'
              },
              'beautiful': {
                  positive: 'beautiful',
                  comparative: 'more beautiful',
                  superlative: 'most beautiful'
              },
              'belated': {
                  positive: 'belated',
                  comparative: 'more belated',
                  superlative: 'most belated'
              },
              'beloved': {
                  positive: 'beloved',
                  comparative: 'more beloved',
                  superlative: 'most beloved'
              },
              'beneficial': {
                  positive: 'beneficial',
                  comparative: 'more beneficial',
                  superlative: 'most beneficial'
              },
              'bewitched': {
                  positive: 'bewitched',
                  comparative: 'more bewitched',
                  superlative: 'most bewitched'
              },
              'big': {
                  positive: 'big',
                  comparative: 'bigger',
                  superlative: 'biggest'
              },
              'big-hearted': {
                  positive: 'big-hearted',
                  comparative: 'more big-hearted',
                  superlative: 'most big-hearted'
              },
              'biodegradable': {
                  positive: 'biodegradable',
                  comparative: 'more biodegradable',
                  superlative: 'most biodegradable'
              },
              'bite-sized': {
                  positive: 'bite-sized',
                  comparative: 'bite-sized',
                  superlative: 'bite-sized'
              },
              'bitter': {
                  positive: 'bitter',
                  comparative: 'bitterer',
                  superlative: 'bitterest'
              },
              'black': {
                  positive: 'black',
                  comparative: 'blacker',
                  superlative: 'blackest'
              },
              'black-and-white': {
                  positive: 'black-and-white',
                  comparative: 'black-and-white',
                  superlative: 'black-and-white'
              },
              'bland': {
                  positive: 'bland',
                  comparative: 'blander',
                  superlative: 'blandest'
              },
              'blank': {
                  positive: 'blank',
                  comparative: 'more blank',
                  superlative: 'most blank'
              },
              'bleak': {
                  positive: 'bleak',
                  comparative: 'bleaker',
                  superlative: 'bleakest'
              },
              'blind': {
                  positive: 'blind',
                  comparative: 'blinder',
                  superlative: 'blindest'
              },
              'blissful': {
                  positive: 'blissful',
                  comparative: 'more blissful',
                  superlative: 'most blissful'
              },
              'blond': {
                  positive: 'blond',
                  comparative: 'blonder',
                  superlative: 'blondest'
              },
              'bloody': {
                  positive: 'bloody',
                  comparative: 'bloodier',
                  superlative: 'bloodiest'
              },
              'blue': {
                  positive: 'blue',
                  comparative: 'bluer',
                  superlative: 'bluest'
              },
              'blushing': {
                  positive: 'blushing',
                  comparative: 'more blushing',
                  superlative: 'most blushing'
              },
              'bogus': {
                  positive: 'bogus',
                  comparative: 'more bogus',
                  superlative: 'most bogus'
              },
              'boiling': {
                  positive: 'boiling',
                  comparative: 'more boiling',
                  superlative: 'most boiling'
              },
              'bold': {
                  positive: 'bold',
                  comparative: 'bolder',
                  superlative: 'boldest'
              },
              'bony': {
                  positive: 'bony',
                  comparative: 'bonier',
                  superlative: 'boniest'
              },
              'boring': {
                  positive: 'boring',
                  comparative: 'more boring',
                  superlative: 'most boring'
              },
              'bossy': {
                  positive: 'bossy',
                  comparative: 'bossier',
                  superlative: 'bossiest'
              },
              'bouncy': {
                  positive: 'bouncy',
                  comparative: 'bouncier',
                  superlative: 'bounciest'
              },
              'bountiful': {
                  positive: 'bountiful',
                  comparative: 'more bountiful',
                  superlative: 'most bountiful'
              },
              'brave': {
                  positive: 'brave',
                  comparative: 'braver',
                  superlative: 'bravest'
              },
              'breakable': {
                  positive: 'breakable',
                  comparative: 'more breakable',
                  superlative: 'most breakable'
              },
              'brief': {
                  positive: 'brief',
                  comparative: 'briefer',
                  superlative: 'briefest'
              },
              'bright': {
                  positive: 'bright',
                  comparative: 'brighter',
                  superlative: 'brightest'
              },
              'brilliant': {
                  positive: 'brilliant',
                  comparative: 'more brilliant',
                  superlative: 'most brilliant'
              },
              'brisk': {
                  positive: 'brisk',
                  comparative: 'more brisk',
                  superlative: 'most brisk'
              },
              'broad': {
                  positive: 'broad',
                  comparative: 'broader',
                  superlative: 'broadest'
              },
              'broken': {
                  positive: 'broken',
                  comparative: 'more broken',
                  superlative: 'most broken'
              },
              'bronze': {
                  positive: 'bronze',
                  comparative: 'more bronze',
                  superlative: 'most bronze'
              },
              'brown': {
                  positive: 'brown',
                  comparative: 'more brown',
                  superlative: 'most brown'
              },
              'bubbly': {
                  positive: 'bubbly',
                  comparative: 'bubblier',
                  superlative: 'bubbliest'
              },
              'bulky': {
                  positive: 'bulky',
                  comparative: 'bulkier',
                  superlative: 'bulkiest'
              },
              'bumpy': {
                  positive: 'bumpy',
                  comparative: 'bumpier',
                  superlative: 'bumpiest'
              },
              'buoyant': {
                  positive: 'buoyant',
                  comparative: 'more buoyant',
                  superlative: 'most buoyant'
              },
              'burdensome': {
                  positive: 'burdensome',
                  comparative: 'more burdensome',
                  superlative: 'most burdensome'
              },
              'burly': {
                  positive: 'burly',
                  comparative: 'burlier',
                  superlative: 'burliest'
              },
              'bustling': {
                  positive: 'bustling',
                  comparative: 'more bustling',
                  superlative: 'most bustling'
              },
              'busy': {
                  positive: 'busy',
                  comparative: 'busier',
                  superlative: 'busiest'
              },
              'buttery': {
                  positive: 'buttery',
                  comparative: 'butterier',
                  superlative: 'butteriest'
              },
              'calculating': {
                  positive: 'calculating',
                  comparative: 'more calculating',
                  superlative: 'most calculating'
              },
              'calm': {
                  positive: 'calm',
                  comparative: 'calmer',
                  superlative: 'calmest'
              },
              'candid': {
                  positive: 'candid',
                  comparative: 'candider',
                  superlative: 'candidest'
              },
              'canine': {
                  positive: 'canine',
                  comparative: 'canine',
                  superlative: 'canine'
              },
              'capital': {
                  positive: 'capital',
                  comparative: 'capital',
                  superlative: 'capital'
              },
              'carefree': {
                  positive: 'carefree',
                  comparative: 'more carefree',
                  superlative: 'most carefree'
              },
              'careful': {
                  positive: 'careful',
                  comparative: 'more careful',
                  superlative: 'most careful'
              },
              'careless': {
                  positive: 'careless',
                  comparative: 'more careless',
                  superlative: 'most careless'
              },
              'caring': {
                  positive: 'caring',
                  comparative: 'more caring',
                  superlative: 'most caring'
              },
              'cautious': {
                  positive: 'cautious',
                  comparative: 'more cautious',
                  superlative: 'most cautious'
              },
              'cavernous': {
                  positive: 'cavernous',
                  comparative: 'more cavernous',
                  superlative: 'most cavernous'
              },
              'celebrated': {
                  positive: 'celebrated',
                  comparative: 'more celebrated',
                  superlative: 'most celebrated'
              },
              'charming': {
                  positive: 'charming',
                  comparative: 'more charming',
                  superlative: 'most charming'
              },
              'cheap': {
                  positive: 'cheap',
                  comparative: 'cheaper',
                  superlative: 'cheapest'
              },
              'cheerful': {
                  positive: 'cheerful',
                  comparative: 'more cheerful',
                  superlative: 'most cheerful'
              },
              'cheery': {
                  positive: 'cheery',
                  comparative: 'cheerier',
                  superlative: 'cheeriest'
              },
              'chewy': {
                  positive: 'chewy',
                  comparative: 'chewier',
                  superlative: 'chewiest'
              },
              'chief': {
                  positive: 'chief',
                  comparative: 'chief',
                  superlative: 'chief'
              },
              'chilly': {
                  positive: 'chilly',
                  comparative: 'chillier',
                  superlative: 'chilliest'
              },
              'chubby': {
                  positive: 'chubby',
                  comparative: 'chubbier',
                  superlative: 'chubbiest'
              },
              'circular': {
                  positive: 'circular',
                  comparative: 'more circular',
                  superlative: 'most circular'
              },
              'classic': {
                  positive: 'classic',
                  comparative: 'more classic',
                  superlative: 'most classic'
              },
              'classy': {
                  positive: 'classy',
                  comparative: 'classier',
                  superlative: 'classiest'
              },
              'clean': {
                  positive: 'clean',
                  comparative: 'cleaner',
                  superlative: 'cleanest'
              },
              'clear': {
                  positive: 'clear',
                  comparative: 'clearer',
                  superlative: 'clearest'
              },
              'clear-cut': {
                  positive: 'clear-cut',
                  comparative: 'more clear-cut',
                  superlative: 'most clear-cut'
              },
              'clever': {
                  positive: 'clever',
                  comparative: 'cleverer',
                  superlative: 'cleverest'
              },
              'close': {
                  positive: 'close',
                  comparative: 'closer',
                  superlative: 'closest'
              },
              'closed': {
                  positive: 'closed',
                  comparative: 'closed',
                  superlative: 'closed'
              },
              'cloudy': {
                  positive: 'cloudy',
                  comparative: 'cloudier',
                  superlative: 'cloudiest'
              },
              'clueless': {
                  positive: 'clueless',
                  comparative: 'more clueless',
                  superlative: 'most clueless'
              },
              'clumsy': {
                  positive: 'clumsy',
                  comparative: 'clumsier',
                  superlative: 'clumsiest'
              },
              'cluttered': {
                  positive: 'cluttered',
                  comparative: 'more cluttered',
                  superlative: 'most cluttered'
              },
              'coarse': {
                  positive: 'coarse',
                  comparative: 'coarser',
                  superlative: 'coarsest'
              },
              'cold': {
                  positive: 'cold',
                  comparative: 'colder',
                  superlative: 'coldest'
              },
              'colorful': {
                  positive: 'colorful',
                  comparative: 'more colorful',
                  superlative: 'most colorful'
              },
              'colorless': {
                  positive: 'colorless',
                  comparative: 'more colorless',
                  superlative: 'most colorless'
              },
              'colossal': {
                  positive: 'colossal',
                  comparative: 'more colossal',
                  superlative: 'most colossal'
              },
              'comfortable': {
                  positive: 'comfortable',
                  comparative: 'more comfortable',
                  superlative: 'most comfortable'
              },
              'common': {
                  positive: 'common',
                  comparative: 'more common',
                  superlative: 'most common'
              },
              'compassionate': {
                  positive: 'compassionate',
                  comparative: 'more compassionate',
                  superlative: 'most compassionate'
              },
              'competent': {
                  positive: 'competent',
                  comparative: 'more competent',
                  superlative: 'most competent'
              },
              'complete': {
                  positive: 'complete',
                  comparative: 'more complete',
                  superlative: 'most complete'
              },
              'complex': {
                  positive: 'complex',
                  comparative: 'more complex',
                  superlative: 'most complex'
              },
              'complicated': {
                  positive: 'complicated',
                  comparative: 'more complicated',
                  superlative: 'most complicated'
              },
              'composed': {
                  positive: 'composed',
                  comparative: 'more composed',
                  superlative: 'most composed'
              },
              'concerned': {
                  positive: 'concerned',
                  comparative: 'more concerned',
                  superlative: 'most concerned'
              },
              'concrete': {
                  positive: 'concrete',
                  comparative: 'more concrete',
                  superlative: 'most concrete'
              },
              'confused': {
                  positive: 'confused',
                  comparative: 'more confused',
                  superlative: 'most confused'
              },
              'conscious': {
                  positive: 'conscious',
                  comparative: 'more conscious',
                  superlative: 'most conscious'
              },
              'considerate': {
                  positive: 'considerate',
                  comparative: 'more considerate',
                  superlative: 'most considerate'
              },
              'constant': {
                  positive: 'constant',
                  comparative: 'more constant',
                  superlative: 'most constant'
              },
              'content': {
                  positive: 'content',
                  comparative: 'more content',
                  superlative: 'most content'
              },
              'conventional': {
                  positive: 'conventional',
                  comparative: 'more conventional',
                  superlative: 'most conventional'
              },
              'cooked': {
                  positive: 'cooked',
                  comparative: 'more cooked',
                  superlative: 'most cooked'
              },
              'cool': {
                  positive: 'cool',
                  comparative: 'cooler',
                  superlative: 'coolest'
              },
              'cooperative': {
                  positive: 'cooperative',
                  comparative: 'more cooperative',
                  superlative: 'most cooperative'
              },
              'coordinated': {
                  positive: 'coordinated',
                  comparative: 'more coordinated',
                  superlative: 'most coordinated'
              },
              'corny': {
                  positive: 'corny',
                  comparative: 'cornier',
                  superlative: 'corniest'
              },
              'corrupt': {
                  positive: 'corrupt',
                  comparative: 'more corrupt',
                  superlative: 'most corrupt'
              },
              'costly': {
                  positive: 'costly',
                  comparative: 'costlier',
                  superlative: 'costliest'
              },
              'courageous': {
                  positive: 'courageous',
                  comparative: 'more courageous',
                  superlative: 'most courageous'
              },
              'courteous': {
                  positive: 'courteous',
                  comparative: 'more courteous',
                  superlative: 'most courteous'
              },
              'crafty': {
                  positive: 'crafty',
                  comparative: 'craftier',
                  superlative: 'craftiest'
              },
              'crazy': {
                  positive: 'crazy',
                  comparative: 'crazier',
                  superlative: 'craziest'
              },
              'creamy': {
                  positive: 'creamy',
                  comparative: 'creamier',
                  superlative: 'creamiest'
              },
              'creative': {
                  positive: 'creative',
                  comparative: 'more creative',
                  superlative: 'most creative'
              },
              'creepy': {
                  positive: 'creepy',
                  comparative: 'creepier',
                  superlative: 'creepiest'
              },
              'criminal': {
                  positive: 'criminal',
                  comparative: 'more criminal',
                  superlative: 'most criminal'
              },
              'crispy': {
                  positive: 'crispy',
                  comparative: 'crispier',
                  superlative: 'crispiest'
              },
              'critical': {
                  positive: 'critical',
                  comparative: 'more critical',
                  superlative: 'most critical'
              },
              'crooked': {
                  positive: 'crooked',
                  comparative: 'more crooked',
                  superlative: 'most crooked'
              },
              'crowded': {
                  positive: 'crowded',
                  comparative: 'more crowded',
                  superlative: 'most crowded'
              },
              'cruel': {
                  positive: 'cruel',
                  comparative: 'crueller',
                  superlative: 'cruellest'
              },
              'crunchy': {
                  positive: 'crunchy',
                  comparative: 'crunchier',
                  superlative: 'crunchiest'
              },
              'crushing': {
                  positive: 'crushing',
                  comparative: 'more crushing',
                  superlative: 'most crushing'
              },
              'cuddly': {
                  positive: 'cuddly',
                  comparative: 'cuddlier',
                  superlative: 'cuddliest'
              },
              'cultivated': {
                  positive: 'cultivated',
                  comparative: 'more cultivated',
                  superlative: 'most cultivated'
              },
              'cultured': {
                  positive: 'cultured',
                  comparative: 'more cultured',
                  superlative: 'most cultured'
              },
              'cumbersome': {
                  positive: 'cumbersome',
                  comparative: 'more cumbersome',
                  superlative: 'most cumbersome'
              },
              'curly': {
                  positive: 'curly',
                  comparative: 'curly',
                  superlative: 'curliest'
              },
              'curvy': {
                  positive: 'curvy',
                  comparative: 'curvier',
                  superlative: 'curviest'
              },
              'cute': {
                  positive: 'cute',
                  comparative: 'cuter',
                  superlative: 'cutest'
              },
              'cylindrical': {
                  positive: 'cylindrical',
                  comparative: 'more cylindrical',
                  superlative: 'most cylindrical'
              },
              'damaged': {
                  positive: 'damaged',
                  comparative: 'more damaged',
                  superlative: 'most damaged'
              },
              'damp': {
                  positive: 'damp',
                  comparative: 'damper',
                  superlative: 'dampest'
              },
              'dangerous': {
                  positive: 'dangerous',
                  comparative: 'more dangerous',
                  superlative: 'most dangerous'
              },
              'dapper': {
                  positive: 'dapper',
                  comparative: 'dapperer',
                  superlative: 'dapperest'
              },
              'daring': {
                  positive: 'daring',
                  comparative: 'more daring',
                  superlative: 'most daring'
              },
              'dark': {
                  positive: 'dark',
                  comparative: 'darker',
                  superlative: 'darkest'
              },
              'darling': {
                  positive: 'darling',
                  comparative: 'darlinger',
                  superlative: 'darlingest'
              },
              'dazzling': {
                  positive: 'dazzling',
                  comparative: 'more dazzling',
                  superlative: 'most dazzling'
              },
              'dead': {
                  positive: 'dead',
                  comparative: '',
                  superlative: ''
              },
              'deadly': {
                  positive: 'deadly',
                  comparative: 'deadlier',
                  superlative: 'deadliest'
              },
              'deafening': {
                  positive: 'deafening',
                  comparative: 'more deafening',
                  superlative: 'most deafening'
              },
              'dear': {
                  positive: 'dear',
                  comparative: 'dearer',
                  superlative: 'dearest'
              },
              'decent': {
                  positive: 'decent',
                  comparative: 'more decent',
                  superlative: 'most decent'
              },
              'decimal': {
                  positive: 'decimal',
                  comparative: 'decimal',
                  superlative: 'decimal'
              },
              'decisive': {
                  positive: 'decisive',
                  comparative: 'more decisive',
                  superlative: 'most decisive'
              },
              'deep': {
                  positive: 'deep',
                  comparative: 'deeper',
                  superlative: 'deepest'
              },
              'defenseless': {
                  positive: 'defenseless',
                  comparative: 'more defenseless',
                  superlative: 'most defenseless'
              },
              'defensive': {
                  positive: 'defensive',
                  comparative: 'more defensive',
                  superlative: 'most defensive'
              },
              'defiant': {
                  positive: 'defiant',
                  comparative: 'more defiant',
                  superlative: 'most defiant'
              },
              'deficient': {
                  positive: 'deficient',
                  comparative: 'more deficient',
                  superlative: 'most deficient'
              },
              'definite': {
                  positive: 'definite',
                  comparative: 'more definite',
                  superlative: 'most definite'
              },
              'delectable': {
                  positive: 'delectable',
                  comparative: 'more delectable',
                  superlative: 'most delectable'
              },
              'delicious': {
                  positive: 'delicious',
                  comparative: 'more delicious',
                  superlative: 'most delicious'
              },
              'delightful': {
                  positive: 'delightful',
                  comparative: 'more delightful',
                  superlative: 'most delightful'
              },
              'delirious': {
                  positive: 'delirious',
                  comparative: 'more delirious',
                  superlative: 'most delirious'
              },
              'demanding': {
                  positive: 'demanding',
                  comparative: 'more demanding',
                  superlative: 'most demanding'
              },
              'dense': {
                  positive: 'dense',
                  comparative: 'denser',
                  superlative: 'densest'
              },
              'dental': {
                  positive: 'dental',
                  comparative: 'more dental',
                  superlative: 'most dental'
              },
              'dependable': {
                  positive: 'dependable',
                  comparative: 'more dependable',
                  superlative: 'most dependable'
              },
              'dependent': {
                  positive: 'dependent',
                  comparative: 'more dependent',
                  superlative: 'most dependent'
              },
              'descriptive': {
                  positive: 'descriptive',
                  comparative: 'more descriptive',
                  superlative: 'most descriptive'
              },
              'deserted': {
                  positive: 'deserted',
                  comparative: 'more deserted',
                  superlative: 'most deserted'
              },
              'detailed': {
                  positive: 'detailed',
                  comparative: 'more detailed',
                  superlative: 'most detailed'
              },
              'determined': {
                  positive: 'determined',
                  comparative: 'more determined',
                  superlative: 'most determined'
              },
              'devoted': {
                  positive: 'devoted',
                  comparative: 'more devoted',
                  superlative: 'most devoted'
              },
              'different': {
                  positive: 'different',
                  comparative: 'more different',
                  superlative: 'most different'
              },
              'difficult': {
                  positive: 'difficult',
                  comparative: 'more difficult',
                  superlative: 'most difficult'
              },
              'digital': {
                  positive: 'digital',
                  comparative: 'digital',
                  superlative: 'digital'
              },
              'diligent': {
                  positive: 'diligent',
                  comparative: 'more diligent',
                  superlative: 'most diligent'
              },
              'dim': {
                  positive: 'dim',
                  comparative: 'dimmer',
                  superlative: 'dimmest'
              },
              'dimpled': {
                  positive: 'dimpled',
                  comparative: 'more dimpled',
                  superlative: 'most dimpled'
              },
              'dimwitted': {
                  positive: 'dimwitted',
                  comparative: 'more dimwitted',
                  superlative: 'most dimwitted'
              },
              'direct': {
                  positive: 'direct',
                  comparative: 'directer',
                  superlative: 'directest'
              },
              'dirty': {
                  positive: 'dirty',
                  comparative: 'dirtier',
                  superlative: 'dirtiest'
              },
              'disastrous': {
                  positive: 'disastrous',
                  comparative: 'more disastrous',
                  superlative: 'most disastrous'
              },
              'discrete': {
                  positive: 'discrete',
                  comparative: 'more discrete',
                  superlative: 'most discrete'
              },
              'disgusting': {
                  positive: 'disgusting',
                  comparative: 'more disgusting',
                  superlative: 'most disgusting'
              },
              'dishonest': {
                  positive: 'dishonest',
                  comparative: 'more dishonest',
                  superlative: 'most dishonest'
              },
              'disloyal': {
                  positive: 'disloyal',
                  comparative: 'more disloyal',
                  superlative: 'most disloyal'
              },
              'dismal': {
                  positive: 'dismal',
                  comparative: 'more dismal',
                  superlative: 'most dismal'
              },
              'distant': {
                  positive: 'distant',
                  comparative: 'more distant',
                  superlative: 'most distant'
              },
              'distinct': {
                  positive: 'distinct',
                  comparative: 'more distinct',
                  superlative: 'most distinct'
              },
              'distorted': {
                  positive: 'distorted',
                  comparative: 'more distorted',
                  superlative: 'most distorted'
              },
              'dizzy': {
                  positive: 'dizzy',
                  comparative: 'dizzier',
                  superlative: 'dizziest'
              },
              'dopey': {
                  positive: 'dopey',
                  comparative: 'more dopey',
                  superlative: 'most dopey'
              },
              'doting': {
                  positive: 'doting',
                  comparative: 'more doting',
                  superlative: 'most doting'
              },
              'double': {
                  positive: 'double',
                  comparative: 'double',
                  superlative: 'double'
              },
              'downright': {
                  positive: 'downright',
                  comparative: 'more downright',
                  superlative: 'most downright'
              },
              'drab': {
                  positive: 'drab',
                  comparative: 'drabber',
                  superlative: 'drabbest'
              },
              'drafty': {
                  positive: 'drafty',
                  comparative: 'more drafty',
                  superlative: 'most drafty'
              },
              'dramatic': {
                  positive: 'dramatic',
                  comparative: 'more dramatic',
                  superlative: 'most dramatic'
              },
              'dreary': {
                  positive: 'dreary',
                  comparative: 'more dreary',
                  superlative: 'most dreary'
              },
              'droopy': {
                  positive: 'droopy',
                  comparative: 'droopier',
                  superlative: 'droopiest'
              },
              'dry': {
                  positive: 'dry',
                  comparative: 'drier',
                  superlative: 'driest'
              },
              'dual': {
                  positive: 'dual',
                  comparative: 'dual',
                  superlative: 'dual'
              },
              'dull': {
                  positive: 'dull',
                  comparative: 'duller',
                  superlative: 'dullest'
              },
              'dumb': {
                  positive: 'dumb',
                  comparative: 'dumber',
                  superlative: 'dumbest'
              },
              'dusty': {
                  positive: 'dusty',
                  comparative: 'dustier',
                  superlative: 'dustiest'
              },
              'dutiful': {
                  positive: 'dutiful',
                  comparative: 'more dutiful',
                  superlative: 'most dutiful'
              },
              'eager': {
                  positive: 'eager',
                  comparative: 'eagerer',
                  superlative: 'eagerest'
              },
              'early': {
                  positive: 'early',
                  comparative: 'earlier',
                  superlative: 'earliest'
              },
              'earnest': {
                  positive: 'earnest',
                  comparative: 'more earnest',
                  superlative: 'most earnest'
              },
              'easy': {
                  positive: 'easy',
                  comparative: 'easier',
                  superlative: 'easiest'
              },
              'easy-going': {
                  positive: 'easy-going',
                  comparative: 'more easy-going',
                  superlative: 'most easy-going'
              },
              'ecstatic': {
                  positive: 'ecstatic',
                  comparative: 'more ecstatic',
                  superlative: 'most ecstatic'
              },
              'edible': {
                  positive: 'edible',
                  comparative: 'more edible',
                  superlative: 'most edible'
              },
              'educated': {
                  positive: 'educated',
                  comparative: 'more educated',
                  superlative: 'most educated'
              },
              'elaborate': {
                  positive: 'elaborate',
                  comparative: 'more elaborate',
                  superlative: 'most elaborate'
              },
              'elastic': {
                  positive: 'elastic',
                  comparative: 'more elastic',
                  superlative: 'most elastic'
              },
              'elated': {
                  positive: 'elated',
                  comparative: 'more elated',
                  superlative: 'most elated'
              },
              'elderly': {
                  positive: 'elderly',
                  comparative: 'elderly',
                  superlative: 'elderly'
              },
              'electric': {
                  positive: 'electric',
                  comparative: 'electric',
                  superlative: 'electric'
              },
              'elegant': {
                  positive: 'elegant',
                  comparative: 'more elegant',
                  superlative: 'most elegant'
              },
              'elementary': {
                  positive: 'elementary',
                  comparative: 'more elementary',
                  superlative: 'most elementary'
              },
              'elliptical': {
                  positive: 'elliptical',
                  comparative: 'more elliptical',
                  superlative: 'most elliptical'
              },
              'embarrassed': {
                  positive: 'embarrassed',
                  comparative: 'more embarrassed',
                  superlative: 'most embarrassed'
              },
              'embellished': {
                  positive: 'embellished',
                  comparative: 'more embellished',
                  superlative: 'most embellished'
              },
              'eminent': {
                  positive: 'eminent',
                  comparative: 'more eminent',
                  superlative: 'most eminent'
              },
              'emotional': {
                  positive: 'emotional',
                  comparative: 'more emotional',
                  superlative: 'most emotional'
              },
              'empty': {
                  positive: 'empty',
                  comparative: 'emptier',
                  superlative: 'emptiest'
              },
              'enchanted': {
                  positive: 'enchanted',
                  comparative: 'more enchanted',
                  superlative: 'most enchanted'
              },
              'enchanting': {
                  positive: 'enchanting',
                  comparative: 'more enchanting',
                  superlative: 'most enchanting'
              },
              'energetic': {
                  positive: 'energetic',
                  comparative: 'more energetic',
                  superlative: 'most energetic'
              },
              'enjoyable': {
                  positive: 'enjoyable',
                  comparative: 'more enjoyable',
                  superlative: 'most enjoyable'
              },
              'enlightened': {
                  positive: 'enlightened',
                  comparative: 'more enlightened',
                  superlative: 'most enlightened'
              },
              'enormous': {
                  positive: 'enormous',
                  comparative: 'more enormous',
                  superlative: 'most enormous'
              },
              'enraged': {
                  positive: 'enraged',
                  comparative: 'more enraged',
                  superlative: 'most enraged'
              },
              'entire': {
                  positive: 'entire',
                  comparative: 'entire',
                  superlative: 'entire'
              },
              'envious': {
                  positive: 'envious',
                  comparative: 'more envious',
                  superlative: 'most envious'
              },
              'equal': {
                  positive: 'equal',
                  comparative: 'more equal',
                  superlative: 'most equal'
              },
              'equatorial': {
                  positive: 'equatorial',
                  comparative: 'more equatorial',
                  superlative: 'most equatorial'
              },
              'essential': {
                  positive: 'essential',
                  comparative: 'more essential',
                  superlative: 'most essential'
              },
              'esteemed': {
                  positive: 'esteemed',
                  comparative: 'more esteemed',
                  superlative: 'most esteemed'
              },
              'ethical': {
                  positive: 'ethical',
                  comparative: 'more ethical',
                  superlative: 'most ethical'
              },
              'euphoric': {
                  positive: 'euphoric',
                  comparative: 'more euphoric',
                  superlative: 'most euphoric'
              },
              'even': {
                  positive: 'even',
                  comparative: 'more even',
                  superlative: 'most even'
              },
              'evergreen': {
                  positive: 'evergreen',
                  comparative: 'evergreen',
                  superlative: 'evergreen'
              },
              'everlasting': {
                  positive: 'everlasting',
                  comparative: 'more everlasting',
                  superlative: 'most everlasting'
              },
              'evil': {
                  positive: 'evil',
                  comparative: 'worse',
                  superlative: 'worst'
              },
              'excellent': {
                  positive: 'excellent',
                  comparative: 'more excellent',
                  superlative: 'most excellent'
              },
              'excitable': {
                  positive: 'excitable',
                  comparative: 'more excitable',
                  superlative: 'most excitable'
              },
              'excited': {
                  positive: 'excited',
                  comparative: 'more excited',
                  superlative: 'most excited'
              },
              'exciting': {
                  positive: 'exciting',
                  comparative: 'more exciting',
                  superlative: 'most exciting'
              },
              'exemplary': {
                  positive: 'exemplary',
                  comparative: 'more exemplary',
                  superlative: 'most exemplary'
              },
              'exhausted': {
                  positive: 'exhausted',
                  comparative: 'more exhausted',
                  superlative: 'most exhausted'
              },
              'exotic': {
                  positive: 'exotic',
                  comparative: 'more exotic',
                  superlative: 'most exotic'
              },
              'expensive': {
                  positive: 'expensive',
                  comparative: 'more expensive',
                  superlative: 'most expensive'
              },
              'experienced': {
                  positive: 'experienced',
                  comparative: 'more experienced',
                  superlative: 'most experienced'
              },
              'expert': {
                  positive: 'expert',
                  comparative: 'more expert',
                  superlative: 'most expert'
              },
              'extra-large': {
                  positive: 'extra-large',
                  comparative: 'extra-large',
                  superlative: 'extra-large'
              },
              'extraneous': {
                  positive: 'extraneous',
                  comparative: 'extraneous',
                  superlative: 'extraneous'
              },
              'extra-small': {
                  positive: 'extra-small',
                  comparative: 'extra-small',
                  superlative: 'extra-small'
              },
              'extroverted': {
                  positive: 'extroverted',
                  comparative: 'extroverted',
                  superlative: 'extroverted'
              },
              'fabulous': {
                  positive: 'fabulous',
                  comparative: 'more fabulous',
                  superlative: 'most fabulous'
              },
              'faint': {
                  positive: 'faint',
                  comparative: 'fainter',
                  superlative: 'faintest'
              },
              'fair': {
                  positive: 'fair',
                  comparative: 'fairer',
                  superlative: 'fairest'
              },
              'faithful': {
                  positive: 'faithful',
                  comparative: 'more faithful',
                  superlative: 'most faithful'
              },
              'fake': {
                  positive: 'fake',
                  comparative: 'more fake',
                  superlative: 'most fake'
              },
              'false': {
                  positive: 'false',
                  comparative: 'falser',
                  superlative: 'falsest'
              },
              'familiar': {
                  positive: 'familiar',
                  comparative: 'more familiar',
                  superlative: 'most familiar'
              },
              'famous': {
                  positive: 'famous',
                  comparative: 'more famous',
                  superlative: 'most famous'
              },
              'fancy': {
                  positive: 'fancy',
                  comparative: 'fancier',
                  superlative: 'fanciest'
              },
              'fantastic': {
                  positive: 'fantastic',
                  comparative: 'more fantastic',
                  superlative: 'most fantastic'
              },
              'far': {
                  positive: 'far',
                  comparative: 'further (place or time) OR farther (place)',
                  superlative: 'furthest (place or time) OR farthest (place)'
              },
              'faraway': {
                  positive: 'faraway',
                  comparative: 'faraway',
                  superlative: 'faraway'
              },
              'far-flung': {
                  positive: 'far-flung',
                  comparative: 'more far-flung',
                  superlative: 'most far-flung'
              },
              'far-off': {
                  positive: 'far-off',
                  comparative: 'more far-off',
                  superlative: 'most far-off'
              },
              'fast': {
                  positive: 'fast',
                  comparative: 'faster',
                  superlative: 'fastest'
              },
              'fat': {
                  positive: 'fat',
                  comparative: 'fatter',
                  superlative: 'fattest'
              },
              'fatal': {
                  positive: 'fatal',
                  comparative: 'fatal',
                  superlative: 'fatal'
              },
              'fatherly': {
                  positive: 'fatherly',
                  comparative: 'more fatherly',
                  superlative: 'most fatherly'
              },
              'favorable': {
                  positive: 'favorable',
                  comparative: 'more favorable',
                  superlative: 'most favorable'
              },
              'favorite': {
                  positive: 'favorite',
                  comparative: 'more favorite',
                  superlative: 'most favorite'
              },
              'fearful': {
                  positive: 'fearful',
                  comparative: 'more fearful',
                  superlative: 'most fearful'
              },
              'fearless': {
                  positive: 'fearless',
                  comparative: 'more fearless',
                  superlative: 'most fearless'
              },
              'feisty': {
                  positive: 'feisty',
                  comparative: 'more feisty',
                  superlative: 'most feisty'
              },
              'feline': {
                  positive: 'feline',
                  comparative: 'more feline',
                  superlative: 'most feline'
              },
              'female': {
                  positive: 'female',
                  comparative: 'female',
                  superlative: 'female'
              },
              'feminine': {
                  positive: 'feminine',
                  comparative: 'more feminine',
                  superlative: 'most feminine'
              },
              'few': {
                  positive: 'few',
                  comparative: 'fewer',
                  superlative: 'fewest'
              },
              'fickle': {
                  positive: 'fickle',
                  comparative: 'fickler',
                  superlative: 'ficklest'
              },
              'fierce': {
                  positive: 'fierce',
                  comparative: 'fiercer',
                  superlative: 'fiercest'
              },
              'filthy': {
                  positive: 'filthy',
                  comparative: 'filthier',
                  superlative: 'filthiest'
              },
              'fine': {
                  positive: 'fine',
                  comparative: 'finer',
                  superlative: 'finest'
              },
              'finished': {
                  positive: 'finished',
                  comparative: 'more finished',
                  superlative: 'most finished'
              },
              'firm': {
                  positive: 'firm',
                  comparative: 'firmer',
                  superlative: 'firmest'
              },
              'first': {
                  positive: 'first',
                  comparative: 'first',
                  superlative: 'first'
              },
              'firsthand': {
                  positive: 'firsthand',
                  comparative: 'firsthand',
                  superlative: 'firsthand'
              },
              'fit': {
                  positive: 'fit',
                  comparative: 'fitter',
                  superlative: 'fittest'
              },
              'fitting': {
                  positive: 'fitting',
                  comparative: 'more fitting',
                  superlative: 'most fitting'
              },
              'fixed': {
                  positive: 'fixed',
                  comparative: 'more fixed',
                  superlative: 'most fixed'
              },
              'flaky': {
                  positive: 'flaky',
                  comparative: 'flakier',
                  superlative: 'flakiest'
              },
              'flamboyant': {
                  positive: 'flamboyant',
                  comparative: 'more flamboyant',
                  superlative: 'most flamboyant'
              },
              'flashy': {
                  positive: 'flashy',
                  comparative: 'flashier',
                  superlative: 'flashiest'
              },
              'flat': {
                  positive: 'flat',
                  comparative: 'flatter',
                  superlative: 'flattest'
              },
              'flawed': {
                  positive: 'flawed',
                  comparative: 'more flawed',
                  superlative: 'most flawed'
              },
              'flawless': {
                  positive: 'flawless',
                  comparative: 'more flawless',
                  superlative: 'most flawless'
              },
              'flimsy': {
                  positive: 'flimsy',
                  comparative: 'more flimsy',
                  superlative: 'most flimsy'
              },
              'flippant': {
                  positive: 'flippant',
                  comparative: 'more flippant',
                  superlative: 'most flippant'
              },
              'flowery': {
                  positive: 'flowery',
                  comparative: 'more flowery',
                  superlative: 'most flowery'
              },
              'fluffy': {
                  positive: 'fluffy',
                  comparative: 'fluffier',
                  superlative: 'fluffiest'
              },
              'fluid': {
                  positive: 'fluid',
                  comparative: 'more fluid',
                  superlative: 'most fluid'
              },
              'flustered': {
                  positive: 'flustered',
                  comparative: 'more flustered',
                  superlative: 'most flustered'
              },
              'focused': {
                  positive: 'focused',
                  comparative: 'more focused',
                  superlative: 'most focused'
              },
              'fond': {
                  positive: 'fond',
                  comparative: 'fonder',
                  superlative: 'fondest'
              },
              'foolhardy': {
                  positive: 'foolhardy',
                  comparative: 'foolhardier',
                  superlative: 'follhardiest'
              },
              'foolish': {
                  positive: 'foolish',
                  comparative: 'more foolish',
                  superlative: 'most foolish'
              },
              'forceful': {
                  positive: 'forceful',
                  comparative: 'more forceful',
                  superlative: 'most forceful'
              },
              'fore': {
                  positive: 'fore',
                  comparative: 'former',
                  superlative: 'first'
              },
              // 'fore': {
              //     positive: 'fore',
              //     comparative: 'former',
              //     superlative: 'formost'
              // },
              'forgetful': {
                  positive: 'forgetful',
                  comparative: 'more forgetful',
                  superlative: 'most forgetful'
              },
              'forked': {
                  positive: 'forked',
                  comparative: 'more forked',
                  superlative: 'most forked'
              },
              'formal': {
                  positive: 'formal',
                  comparative: 'more formal',
                  superlative: 'most formal'
              },
              'forsaken': {
                  positive: 'forsaken',
                  comparative: 'more forsaken',
                  superlative: 'most forsaken'
              },
              'forthright': {
                  positive: 'forthright',
                  comparative: 'more forthright',
                  superlative: 'most forthright'
              },
              'fortunate': {
                  positive: 'fortunate',
                  comparative: 'more fortunate',
                  superlative: 'most fortunate'
              },
              'fragrant': {
                  positive: 'fragrant',
                  comparative: 'more fragrant',
                  superlative: 'most fragrant'
              },
              'frail': {
                  positive: 'frail',
                  comparative: 'frailer',
                  superlative: 'frailest'
              },
              'frank': {
                  positive: 'frank',
                  comparative: 'franker',
                  superlative: 'frankest'
              },
              'frayed': {
                  positive: 'frayed',
                  comparative: 'more frayed',
                  superlative: 'most frayed'
              },
              'free': {
                  positive: 'free',
                  comparative: 'freer',
                  superlative: 'freest'
              },
              'french': {
                  positive: 'french',
                  comparative: 'more french',
                  superlative: 'most french'
              },
              'frequent': {
                  positive: 'frequent',
                  comparative: 'more frequent',
                  superlative: 'most frequent'
              },
              'fresh': {
                  positive: 'fresh',
                  comparative: 'fresher',
                  superlative: 'freshest'
              },
              'friendly': {
                  positive: 'friendly',
                  comparative: 'friendlier',
                  superlative: 'friendliest'
              },
              'frightened': {
                  positive: 'frightened',
                  comparative: 'more frightened',
                  superlative: 'most frightened'
              },
              'frightening': {
                  positive: 'frightening',
                  comparative: 'more frightening',
                  superlative: 'most frightening'
              },
              'frigid': {
                  positive: 'frigid',
                  comparative: 'more frigid',
                  superlative: 'most frigid'
              },
              'frilly': {
                  positive: 'frilly',
                  comparative: 'frillier',
                  superlative: 'frilliest'
              },
              'frivolous': {
                  positive: 'frivolous',
                  comparative: 'more frivolous',
                  superlative: 'most frivolous'
              },
              'frizzy': {
                  positive: 'frizzy',
                  comparative: 'frizzier',
                  superlative: 'frizziest'
              },
              'front': {
                  positive: 'front',
                  comparative: 'further front',
                  superlative: 'furthest front'
              },
              'frosty': {
                  positive: 'frosty',
                  comparative: 'frostier',
                  superlative: 'frostiest'
              },
              'frozen': {
                  positive: 'frozen',
                  comparative: 'more frozen',
                  superlative: 'most frozen'
              },
              'frugal': {
                  positive: 'frugal',
                  comparative: 'more frugal',
                  superlative: 'most frugal'
              },
              'fruitful': {
                  positive: 'fruitful',
                  comparative: 'more fruitful',
                  superlative: 'most fruitful'
              },
              'full': {
                  positive: 'full',
                  comparative: 'fuller',
                  superlative: 'fullest'
              },
              'functional': {
                  positive: 'functional',
                  comparative: 'more functional',
                  superlative: 'most functional'
              },
              'funny': {
                  positive: 'funny',
                  comparative: 'funnier',
                  superlative: 'funniest'
              },
              'fussy': {
                  positive: 'fussy',
                  comparative: 'fussier',
                  superlative: 'fussiest'
              },
              'gargantuan': {
                  positive: 'gargantuan',
                  comparative: 'more gargantuan',
                  superlative: 'most gargantuan'
              },
              'gaseous': {
                  positive: 'gaseous',
                  comparative: 'more gaseous',
                  superlative: 'most gaseous'
              },
              'general': {
                  positive: 'general',
                  comparative: 'more general',
                  superlative: 'most general'
              },
              'generous': {
                  positive: 'generous',
                  comparative: 'more generous',
                  superlative: 'most generous'
              },
              'gentle': {
                  positive: 'gentle',
                  comparative: 'gentler',
                  superlative: 'gentlest'
              },
              'genuine': {
                  positive: 'genuine',
                  comparative: 'more genuine',
                  superlative: 'most genuine'
              },
              'giant': {
                  positive: 'giant',
                  comparative: 'giant',
                  superlative: 'giant'
              },
              'giddy': {
                  positive: 'giddy',
                  comparative: 'giddier',
                  superlative: 'giddiest'
              },
              'gifted': {
                  positive: 'gifted',
                  comparative: 'more gifted',
                  superlative: 'most gifted'
              },
              'gigantic': {
                  positive: 'gigantic',
                  comparative: 'more gigantic',
                  superlative: 'most gigantic'
              },
              'giving': {
                  positive: 'giving',
                  comparative: 'more giving',
                  superlative: 'most giving'
              },
              'glamorous': {
                  positive: 'glamorous',
                  comparative: 'more glamorous',
                  superlative: 'most glamorous'
              },
              'glaring': {
                  positive: 'glaring',
                  comparative: 'more glaring',
                  superlative: 'most glaring'
              },
              'gleaming': {
                  positive: 'gleaming',
                  comparative: 'more gleaming',
                  superlative: 'most gleaming'
              },
              'gleeful': {
                  positive: 'gleeful',
                  comparative: 'more gleeful',
                  superlative: 'most gleeful'
              },
              'glittering': {
                  positive: 'glittering',
                  comparative: 'more glittering',
                  superlative: 'most glittering'
              },
              'gloomy': {
                  positive: 'gloomy',
                  comparative: 'gloomier',
                  superlative: 'gloomiest'
              },
              'glorious': {
                  positive: 'glorious',
                  comparative: 'more glorious',
                  superlative: 'most glorious'
              },
              'glossy': {
                  positive: 'glossy',
                  comparative: 'glossier',
                  superlative: 'glossiest'
              },
              'glum': {
                  positive: 'glum',
                  comparative: 'glummer',
                  superlative: 'glummest'
              },
              'golden': {
                  positive: 'golden',
                  comparative: 'more golden',
                  superlative: 'most golden'
              },
              'good-natured': {
                  positive: 'good-natured',
                  comparative: 'more good-natured',
                  superlative: 'most good-natured'
              },
              'gorgeous': {
                  positive: 'gorgeous',
                  comparative: 'more gorgeous',
                  superlative: 'most gorgeous'
              },
              'graceful': {
                  positive: 'graceful',
                  comparative: 'more graceful',
                  superlative: 'most graceful'
              },
              'gracious': {
                  positive: 'gracious',
                  comparative: 'more gracious',
                  superlative: 'most gracious'
              },
              'grand': {
                  positive: 'grand',
                  comparative: 'grander',
                  superlative: 'grandest'
              },
              'grandiose': {
                  positive: 'grandiose',
                  comparative: 'more grandiose',
                  superlative: 'most grandiose'
              },
              'granular': {
                  positive: 'granular',
                  comparative: 'more granular',
                  superlative: 'most granular'
              },
              'grateful': {
                  positive: 'grateful',
                  comparative: 'more grateful',
                  superlative: 'most grateful'
              },
              'grave': {
                  positive: 'grave',
                  comparative: 'graver',
                  superlative: 'gravest'
              },
              'gray': {
                  positive: 'gray',
                  comparative: 'grayer',
                  superlative: 'grayest'
              },
              'greasy': {
                  positive: 'greasy',
                  comparative: 'greasier',
                  superlative: 'greasiest'
              },
              'great': {
                  positive: 'great',
                  comparative: 'greater',
                  superlative: 'greatest'
              },
              'greedy': {
                  positive: 'greedy',
                  comparative: 'greedier',
                  superlative: 'greediest'
              },
              'green': {
                  positive: 'green',
                  comparative: 'greener',
                  superlative: 'greenest'
              },
              'gregarious': {
                  positive: 'gregarious',
                  comparative: 'more gregarious',
                  superlative: 'most gregarious'
              },
              'grim': {
                  positive: 'grim',
                  comparative: 'grimmer',
                  superlative: 'grimmest'
              },
              'grimy': {
                  positive: 'grimy',
                  comparative: 'grimier',
                  superlative: 'grimiest'
              },
              'gripping': {
                  positive: 'gripping',
                  comparative: 'more gripping',
                  superlative: 'most gripping'
              },
              'grizzled': {
                  positive: 'grizzled',
                  comparative: 'more grizzled',
                  superlative: 'most grizzled'
              },
              'gross': {
                  positive: 'gross',
                  comparative: 'grosser',
                  superlative: 'grossest'
              },
              'grotesque': {
                  positive: 'grotesque',
                  comparative: 'grotesquer',
                  superlative: 'grotesqest'
              },
              'grouchy': {
                  positive: 'grouchy',
                  comparative: 'grouchier',
                  superlative: 'grouchiest'
              },
              'grounded': {
                  positive: 'grounded',
                  comparative: 'more grounded',
                  superlative: 'most grounded'
              },
              'growing': {
                  positive: 'growing',
                  comparative: 'growing',
                  superlative: 'growing'
              },
              'growling': {
                  positive: 'growling',
                  comparative: 'growling',
                  superlative: 'growling'
              },
              'grown': {
                  positive: 'grown',
                  comparative: 'more grown',
                  superlative: 'most grown'
              },
              'grubby': {
                  positive: 'grubby',
                  comparative: 'grubbier',
                  superlative: 'grubbiest'
              },
              'gruesome': {
                  positive: 'gruesome',
                  comparative: 'more gruesome',
                  superlative: 'most gruesome'
              },
              'grumpy': {
                  positive: 'grumpy',
                  comparative: 'grumpier',
                  superlative: 'grumpiest'
              },
              'guilty': {
                  positive: 'guilty',
                  comparative: 'guilter',
                  superlative: 'guiltiest'
              },
              'gullible': {
                  positive: 'gullible',
                  comparative: 'more gullible',
                  superlative: 'most gullible'
              },
              'gummy': {
                  positive: 'gummy',
                  comparative: 'gummier',
                  superlative: 'gummiest'
              },
              'hairy': {
                  positive: 'hairy',
                  comparative: 'hairier',
                  superlative: 'hairiest'
              },
              'half': {
                  positive: 'half',
                  comparative: 'half',
                  superlative: 'half'
              },
              'handmade': {
                  positive: 'handmade',
                  comparative: 'handmade',
                  superlative: 'handmade'
              },
              'handsome': {
                  positive: 'handsome',
                  comparative: 'more handsome',
                  superlative: 'most handsome'
              },
              'handy': {
                  positive: 'handy',
                  comparative: 'handier',
                  superlative: 'handiest'
              },
              'happy': {
                  positive: 'happy',
                  comparative: 'happier',
                  superlative: 'happiest'
              },
              'happy-go-lucky': {
                  positive: 'happy-go-lucky',
                  comparative: 'more happy-go-lucky',
                  superlative: 'most happy-go-lucky'
              },
              'hard': {
                  positive: 'hard',
                  comparative: 'harder',
                  superlative: 'hardest'
              },
              'harmful': {
                  positive: 'harmful',
                  comparative: 'more harmful',
                  superlative: 'most harmful'
              },
              'harmless': {
                  positive: 'harmless',
                  comparative: 'more harmless',
                  superlative: 'most harmless'
              },
              'harmonious': {
                  positive: 'harmonious',
                  comparative: 'more harmonious',
                  superlative: 'most harmonious'
              },
              'harsh': {
                  positive: 'harsh',
                  comparative: 'harsher',
                  superlative: 'harshest'
              },
              'hasty': {
                  positive: 'hasty',
                  comparative: 'hastier',
                  superlative: 'hastiest'
              },
              'hateful': {
                  positive: 'hateful',
                  comparative: 'more hateful',
                  superlative: 'most hateful'
              },
              'haunting': {
                  positive: 'haunting',
                  comparative: 'more haunting',
                  superlative: 'most haunting'
              },
              'healthy': {
                  positive: 'healthy',
                  comparative: 'healthier',
                  superlative: 'healthiest'
              },
              'heartfelt': {
                  positive: 'heartfelt',
                  comparative: 'more heartfelt',
                  superlative: 'most heartfelt'
              },
              'hearty': {
                  positive: 'hearty',
                  comparative: 'heartier',
                  superlative: 'heartiest'
              },
              'heavenly': {
                  positive: 'heavenly',
                  comparative: 'more heavenly',
                  superlative: 'most heavenly'
              },
              'heavy': {
                  positive: 'heavy',
                  comparative: 'heavier',
                  superlative: 'heaviest'
              },
              'hefty': {
                  positive: 'hefty',
                  comparative: 'heftier',
                  superlative: 'heftiest'
              },
              'helpful': {
                  positive: 'helpful',
                  comparative: 'more helpful',
                  superlative: 'most helpful'
              },
              'helpless': {
                  positive: 'helpless',
                  comparative: 'more helpless',
                  superlative: 'most helpless'
              },
              'hidden': {
                  positive: 'hidden',
                  comparative: 'more hidden',
                  superlative: 'most hidden'
              },
              'hideous': {
                  positive: 'hideous',
                  comparative: 'more hideous',
                  superlative: 'most hideous'
              },
              'high': {
                  positive: 'high',
                  comparative: 'higher',
                  superlative: 'highest'
              },
              'high-level': {
                  positive: 'high-level',
                  comparative: 'high-level',
                  superlative: 'high-level'
              },
              'hilarious': {
                  positive: 'hilarious',
                  comparative: 'more hilarious',
                  superlative: 'most hilarious'
              },
              'hip': {
                  positive: 'hip',
                  comparative: 'hipper',
                  superlative: 'hippest'
              },
              'hoarse': {
                  positive: 'hoarse',
                  comparative: 'hoarser',
                  superlative: 'hoarsest'
              },
              'hollow': {
                  positive: 'hollow',
                  comparative: 'hollower',
                  superlative: 'hollowest'
              },
              'homely': {
                  positive: 'homely',
                  comparative: 'more homely',
                  superlative: 'most homely'
              },
              'honest': {
                  positive: 'honest',
                  comparative: 'more honest',
                  superlative: 'most honest'
              },
              'honorable': {
                  positive: 'honorable',
                  comparative: 'more honorable',
                  superlative: 'most honorable'
              },
              'honored': {
                  positive: 'honored',
                  comparative: 'more honored',
                  superlative: 'most honored'
              },
              'hopeful': {
                  positive: 'hopeful',
                  comparative: 'more hopeful',
                  superlative: 'most hopeful'
              },
              'horrible': {
                  positive: 'horrible',
                  comparative: 'more horrible',
                  superlative: 'most horrible'
              },
              'hospitable': {
                  positive: 'hospitable',
                  comparative: 'more hospitable',
                  superlative: 'most hospitable'
              },
              'hot': {
                  positive: 'hot',
                  comparative: 'hotter',
                  superlative: 'hottest'
              },
              'huge': {
                  positive: 'huge',
                  comparative: 'huger',
                  superlative: 'hugest'
              },
              'humble': {
                  positive: 'humble',
                  comparative: 'humbler',
                  superlative: 'humblest'
              },
              'humiliating': {
                  positive: 'humiliating',
                  comparative: 'more humiliating',
                  superlative: 'most humiliating'
              },
              'humongous': {
                  positive: 'humongous',
                  comparative: 'more humongous',
                  superlative: 'most humongous'
              },
              'hungry': {
                  positive: 'hungry',
                  comparative: 'hungrier',
                  superlative: 'hungriest'
              },
              'hurtful': {
                  positive: 'hurtful',
                  comparative: 'more hurtful',
                  superlative: 'most hurtful'
              },
              'husky': {
                  positive: 'husky',
                  comparative: 'huskier',
                  superlative: 'huskiest'
              },
              'icky': {
                  positive: 'icky',
                  comparative: 'ickier',
                  superlative: 'ickiest'
              },
              'icy': {
                  positive: 'icy',
                  comparative: 'icier',
                  superlative: 'iciest'
              },
              'ideal': {
                  positive: 'ideal',
                  comparative: 'more ideal',
                  superlative: 'most ideal'
              },
              'idealistic': {
                  positive: 'idealistic',
                  comparative: 'more idealistic',
                  superlative: 'most idealistic'
              },
              'identical': {
                  positive: 'identical',
                  comparative: 'more identical',
                  superlative: 'most identical'
              },
              'idiotic': {
                  positive: 'idiotic',
                  comparative: 'more idiotic',
                  superlative: 'most idiotic'
              },
              'idle': {
                  positive: 'idle',
                  comparative: 'more idle',
                  superlative: 'most idle'
              },
              'ignorant': {
                  positive: 'ignorant',
                  comparative: 'more ignorant',
                  superlative: 'most ignorant'
              },
              'ill': {
                  positive: 'ill',
                  comparative: 'worse',
                  superlative: 'worst'
              },
              'illegal': {
                  positive: 'illegal',
                  comparative: 'more illegal',
                  superlative: 'most illegal'
              },
              'ill-fated': {
                  positive: 'ill-fated',
                  comparative: 'more ill-fated',
                  superlative: 'most ill-fated'
              },
              'ill-informed': {
                  positive: 'ill-informed',
                  comparative: 'more ill-informed',
                  superlative: 'most ill-informed'
              },
              'illiterate': {
                  positive: 'illiterate',
                  comparative: 'more illiterate',
                  superlative: 'most illiterate'
              },
              'illustrious': {
                  positive: 'illustrious',
                  comparative: 'more illustrious',
                  superlative: 'most illustrious'
              },
              'imaginary': {
                  positive: 'imaginary',
                  comparative: 'more imaginary',
                  superlative: 'most imaginary'
              },
              'imaginative': {
                  positive: 'imaginative',
                  comparative: 'more imaginative',
                  superlative: 'most imaginative'
              },
              'immaculate': {
                  positive: 'immaculate',
                  comparative: 'more immaculate',
                  superlative: 'most immaculate'
              },
              'immaterial': {
                  positive: 'immaterial',
                  comparative: 'more immaterial',
                  superlative: 'most immaterial'
              },
              'immediate': {
                  positive: 'immediate',
                  comparative: 'more immediate',
                  superlative: 'most immediate'
              },
              'immense': {
                  positive: 'immense',
                  comparative: 'immenser',
                  superlative: 'immensest'
              },
              'impartial': {
                  positive: 'impartial',
                  comparative: 'more impartial',
                  superlative: 'most impartial'
              },
              'impassioned': {
                  positive: 'impassioned',
                  comparative: 'more impassioned',
                  superlative: 'most impassioned'
              },
              'impeccable': {
                  positive: 'impeccable',
                  comparative: 'more impeccable',
                  superlative: 'most impeccable'
              },
              'imperfect': {
                  positive: 'imperfect',
                  comparative: 'more imperfect',
                  superlative: 'most imperfect'
              },
              'imperturbable': {
                  positive: 'imperturbable',
                  comparative: 'more imperturbable',
                  superlative: 'most imperturbable'
              },
              'impish': {
                  positive: 'impish',
                  comparative: 'more impish',
                  superlative: 'most impish'
              },
              'impolite': {
                  positive: 'impolite',
                  comparative: 'impoliter',
                  superlative: 'impolitest'
              },
              'important': {
                  positive: 'important',
                  comparative: 'more important',
                  superlative: 'most important'
              },
              'impossible': {
                  positive: 'impossible',
                  comparative: 'more impossible',
                  superlative: 'most impossible'
              },
              'impractical': {
                  positive: 'impractical',
                  comparative: 'more impractical',
                  superlative: 'most impractical'
              },
              'impressionable': {
                  positive: 'impressionable',
                  comparative: 'more impressionable',
                  superlative: 'most impressionable'
              },
              'impressive': {
                  positive: 'impressive',
                  comparative: 'more impressive',
                  superlative: 'most impressive'
              },
              'improbable': {
                  positive: 'improbable',
                  comparative: 'more improbable',
                  superlative: 'most improbable'
              },
              'impure': {
                  positive: 'impure',
                  comparative: 'more impure',
                  superlative: 'most impure'
              },
              'in': {
                  positive: 'in',
                  comparative: 'inner',
                  superlative: 'innermost'
              },
              'inborn': {
                  positive: 'inborn',
                  comparative: 'inborn',
                  superlative: 'inborn'
              },
              'incomparable': {
                  positive: 'incomparable',
                  comparative: 'more incomparable',
                  superlative: 'most incomparable'
              },
              'incompatible': {
                  positive: 'incompatible',
                  comparative: 'more incompatible',
                  superlative: 'most incompatible'
              },
              'incomplete': {
                  positive: 'incomplete',
                  comparative: 'more incomplete',
                  superlative: 'most incomplete'
              },
              'inconsequential': {
                  positive: 'inconsequential',
                  comparative: 'more inconsequential',
                  superlative: 'most inconsequential'
              },
              'incredible': {
                  positive: 'incredible',
                  comparative: 'more incredible',
                  superlative: 'most incredible'
              },
              'indelible': {
                  positive: 'indelible',
                  comparative: 'more indelible',
                  superlative: 'most indelible'
              },
              'indolent': {
                  positive: 'indolent',
                  comparative: 'more indolent',
                  superlative: 'most indolent'
              },
              'inexperienced': {
                  positive: 'inexperienced',
                  comparative: 'more inexperienced',
                  superlative: 'most inexperienced'
              },
              'infamous': {
                  positive: 'infamous',
                  comparative: 'more infamous',
                  superlative: 'most infamous'
              },
              'infantile': {
                  positive: 'infantile',
                  comparative: 'more infantile',
                  superlative: 'most infantile'
              },
              'infatuated': {
                  positive: 'infatuated',
                  comparative: 'more infatuated',
                  superlative: 'most infatuated'
              },
              'inferior': {
                  positive: 'inferior',
                  comparative: 'inferior',
                  superlative: 'inferior'
              },
              'infinite': {
                  positive: 'infinite',
                  comparative: 'more infinite',
                  superlative: 'most infinite'
              },
              'informal': {
                  positive: 'informal',
                  comparative: 'more informal',
                  superlative: 'most informal'
              },
              'innocent': {
                  positive: 'innocent',
                  comparative: 'more innocent',
                  superlative: 'most innocent'
              },
              'insecure': {
                  positive: 'insecure',
                  comparative: 'more insecure',
                  superlative: 'most insecure'
              },
              'insidious': {
                  positive: 'insidious',
                  comparative: 'more insidious',
                  superlative: 'most insidious'
              },
              'insignificant': {
                  positive: 'insignificant',
                  comparative: 'more insignificant',
                  superlative: 'most insignificant'
              },
              'insistent': {
                  positive: 'insistent',
                  comparative: 'more insistent',
                  superlative: 'most insistent'
              },
              'instructive': {
                  positive: 'instructive',
                  comparative: 'more instructive',
                  superlative: 'most instructive'
              },
              'insubstantial': {
                  positive: 'insubstantial',
                  comparative: 'more insubstantial',
                  superlative: 'most insubstantial'
              },
              'intelligent': {
                  positive: 'intelligent',
                  comparative: 'more intelligent',
                  superlative: 'most intelligent'
              },
              'intent': {
                  positive: 'intent',
                  comparative: 'more intent',
                  superlative: 'most intent'
              },
              'intentional': {
                  positive: 'intentional',
                  comparative: 'more intentional',
                  superlative: 'most intentional'
              },
              'interesting': {
                  positive: 'interesting',
                  comparative: 'more interesting',
                  superlative: 'most interesting'
              },
              'internal': {
                  positive: 'internal',
                  comparative: 'more internal',
                  superlative: 'most internal'
              },
              'international': {
                  positive: 'international',
                  comparative: 'more international',
                  superlative: 'most international'
              },
              'intrepid': {
                  positive: 'intrepid',
                  comparative: 'more intrepid',
                  superlative: 'most intrepid'
              },
              'ironclad': {
                  positive: 'ironclad',
                  comparative: 'ironclad',
                  superlative: 'ironclad'
              },
              'irresponsible': {
                  positive: 'irresponsible',
                  comparative: 'more irresponsible',
                  superlative: 'most irresponsible'
              },
              'irritating': {
                  positive: 'irritating',
                  comparative: 'more irritating',
                  superlative: 'most irritating'
              },
              'itchy': {
                  positive: 'itchy',
                  comparative: 'itchier',
                  superlative: 'itchiest'
              },
              'jaded': {
                  positive: 'jaded',
                  comparative: 'more jaded',
                  superlative: 'most jaded'
              },
              'jagged': {
                  positive: 'jagged',
                  comparative: 'jaggeder',
                  superlative: 'jaggedest'
              },
              'jaunty': {
                  positive: 'jaunty',
                  comparative: 'jauntier',
                  superlative: 'jauntiest'
              },
              'jealous': {
                  positive: 'jealous',
                  comparative: 'more jealous',
                  superlative: 'most jealous'
              },
              'jittery': {
                  positive: 'jittery',
                  comparative: 'jitterier',
                  superlative: 'jitteriest'
              },
              'joint': {
                  positive: 'joint',
                  comparative: 'joint',
                  superlative: 'joint'
              },
              'jolly': {
                  positive: 'jolly',
                  comparative: 'jollier',
                  superlative: 'jolliest'
              },
              'jovial': {
                  positive: 'jovial',
                  comparative: 'more jovial',
                  superlative: 'most jovial'
              },
              'joyful': {
                  positive: 'joyful',
                  comparative: 'more joyful',
                  superlative: 'most joyful'
              },
              'joyous': {
                  positive: 'joyous',
                  comparative: 'more joyous',
                  superlative: 'most joyous'
              },
              'jubilant': {
                  positive: 'jubilant',
                  comparative: 'more jubilant',
                  superlative: 'most jubilant'
              },
              'judicious': {
                  positive: 'judicious',
                  comparative: 'more judicious',
                  superlative: 'most judicious'
              },
              'juicy': {
                  positive: 'juicy',
                  comparative: 'juicier',
                  superlative: 'juiciest'
              },
              'jumbo': {
                  positive: 'jumbo',
                  comparative: 'jumbo',
                  superlative: 'jumbo'
              },
              'jumpy': {
                  positive: 'jumpy',
                  comparative: 'jumpier',
                  superlative: 'jumpiest'
              },
              'junior': {
                  positive: 'junior',
                  comparative: 'junior',
                  superlative: 'junior'
              },
              'juvenile': {
                  positive: 'juvenile',
                  comparative: 'more juvenile',
                  superlative: 'most juvenile'
              },
              'kaleidoscopic': {
                  positive: 'kaleidoscopic',
                  comparative: 'more kaleidoscopic',
                  superlative: 'most kaleidoscopic'
              },
              'keen': {
                  positive: 'keen',
                  comparative: 'more keen',
                  superlative: 'most keen'
              },
              'key': {
                  positive: 'key',
                  comparative: 'more key',
                  superlative: 'most key'
              },
              'kind': {
                  positive: 'kind',
                  comparative: 'kinder',
                  superlative: 'kindest'
              },
              'kindhearted': {
                  positive: 'kindhearted',
                  comparative: 'more kindhearted',
                  superlative: 'most kindhearted'
              },
              'kindly': {
                  positive: 'kindly',
                  comparative: 'kindler',
                  superlative: 'kindliest'
              },
              'klutzy': {
                  positive: 'klutzy',
                  comparative: 'klutzier',
                  superlative: 'klutziest'
              },
              'knobby': {
                  positive: 'knobby',
                  comparative: 'knobbier',
                  superlative: 'knobbiest'
              },
              'knotty': {
                  positive: 'knotty',
                  comparative: 'more knotty',
                  superlative: 'most knotty'
              },
              'knowing': {
                  positive: 'knowing',
                  comparative: 'more knowing',
                  superlative: 'most knowing'
              },
              'knowledgeable': {
                  positive: 'knowledgeable',
                  comparative: 'more knowledgeable',
                  superlative: 'most knowledgeable'
              },
              'known': {
                  positive: 'known',
                  comparative: 'better known',
                  superlative: 'best known'
              },
              'kooky': {
                  positive: 'kooky',
                  comparative: 'kookier',
                  superlative: 'kookiest'
              },
              'kosher': {
                  positive: 'kosher',
                  comparative: 'more kosher',
                  superlative: 'most kosher'
              },
              'lame': {
                  positive: 'lame',
                  comparative: 'lamer',
                  superlative: 'lamest'
              },
              'lanky': {
                  positive: 'lanky',
                  comparative: 'lankier',
                  superlative: 'lankiest'
              },
              'large': {
                  positive: 'large',
                  comparative: 'larger',
                  superlative: 'largest'
              },
              'last': {
                  positive: 'last',
                  comparative: 'last',
                  superlative: 'last'
              },
              'lasting': {
                  positive: 'lasting',
                  comparative: 'more lasting',
                  superlative: 'most lasting'
              },
              'late': {
                  positive: 'late',
                  comparative: 'latter (order) OR later (time)',
                  superlative: 'last (order) OR latest (time)'
              },
              'lawful': {
                  positive: 'lawful',
                  comparative: 'more lawful',
                  superlative: 'most lawful'
              },
              'lavish': {
                  positive: 'lavish',
                  comparative: 'more lavish',
                  superlative: 'most lavish'
              },
              'lazy': {
                  positive: 'lazy',
                  comparative: 'lazier',
                  superlative: 'laziest'
              },
              'leading': {
                  positive: 'leading',
                  comparative: 'more leading',
                  superlative: 'most leading'
              },
              'leafy': {
                  positive: 'leafy',
                  comparative: 'leafier',
                  superlative: 'leafiest'
              },
              'lean': {
                  positive: 'lean',
                  comparative: 'leaner',
                  superlative: 'leaniest'
              },
              'left': {
                  positive: 'left',
                  comparative: 'lefter',
                  superlative: 'leftermost'
              },
              'legal': {
                  positive: 'legal',
                  comparative: 'more legal',
                  superlative: 'most legal'
              },
              'legitimate': {
                  positive: 'legitimate',
                  comparative: 'more legitimate',
                  superlative: 'most legitimate'
              },
              'light': {
                  positive: 'light',
                  comparative: 'lighter',
                  superlative: 'lightest'
              },
              'lighthearted': {
                  positive: 'lighthearted',
                  comparative: 'more lighthearted',
                  superlative: 'most lighthearted'
              },
              'likable': {
                  positive: 'likable',
                  comparative: 'more likable',
                  superlative: 'most likable'
              },
              'likely': {
                  positive: 'likely',
                  comparative: 'likelier',
                  superlative: 'likeliest'
              },
              'limited': {
                  positive: 'limited',
                  comparative: 'more limited',
                  superlative: 'most limited'
              },
              'limp': {
                  positive: 'limp',
                  comparative: 'limper',
                  superlative: 'limpest'
              },
              'linear': {
                  positive: 'linear',
                  comparative: 'more linear',
                  superlative: 'most linear'
              },
              'lined': {
                  positive: 'lined',
                  comparative: 'more lined',
                  superlative: 'most lined'
              },
              'liquid': {
                  positive: 'liquid',
                  comparative: 'more liquid',
                  superlative: 'most liquid'
              },
              'little': {
                  positive: 'little',
                  comparative: 'less (amount) OR littler (size)',
                  superlative: 'least (amount) OR littlest (size)'
              },
              'live': {
                  positive: 'live',
                  comparative: 'live',
                  superlative: 'live'
              },
              'lively': {
                  positive: 'lively',
                  comparative: 'livelier',
                  superlative: 'liveliest'
              },
              'livid': {
                  positive: 'livid',
                  comparative: 'more livid',
                  superlative: 'most livid'
              },
              'loathsome': {
                  positive: 'loathsome',
                  comparative: 'more loathsome',
                  superlative: 'most loathsome'
              },
              'lone': {
                  positive: 'lone',
                  comparative: 'lone',
                  superlative: 'lone'
              },
              'lonely': {
                  positive: 'lonely',
                  comparative: 'lonlier',
                  superlative: 'loneliest'
              },
              'long': {
                  positive: 'long',
                  comparative: 'longer',
                  superlative: 'longest'
              },
              'long-term': {
                  positive: 'long-term',
                  comparative: 'longer-term',
                  superlative: 'longest-term'
              },
              'loose': {
                  positive: 'loose',
                  comparative: 'looser',
                  superlative: 'loosest'
              },
              'lopsided': {
                  positive: 'lopsided',
                  comparative: 'more lopsided',
                  superlative: 'most lopsided'
              },
              'lost': {
                  positive: 'lost',
                  comparative: 'more lost',
                  superlative: 'most lost'
              },
              'loud': {
                  positive: 'loud',
                  comparative: 'louder',
                  superlative: 'loudest'
              },
              'low': {
                  positive: 'low',
                  comparative: 'lower',
                  superlative: 'lowest'
              },
              'lovable': {
                  positive: 'lovable',
                  comparative: 'more lovable',
                  superlative: 'most lovable'
              },
              'lovely': {
                  positive: 'lovely',
                  comparative: 'lovelier',
                  superlative: 'loveliest'
              },
              'loving': {
                  positive: 'loving',
                  comparative: 'more loving',
                  superlative: 'most loving'
              },
              'loyal': {
                  positive: 'loyal',
                  comparative: 'loyaler',
                  superlative: 'loyalest'
              },
              'lucky': {
                  positive: 'lucky',
                  comparative: 'luckier',
                  superlative: 'luckiest'
              },
              'lumbering': {
                  positive: 'lumbering',
                  comparative: 'more lumbering',
                  superlative: 'most lumbering'
              },
              'luminous': {
                  positive: 'luminous',
                  comparative: 'more luminous',
                  superlative: 'most luminous'
              },
              'lumpy': {
                  positive: 'lumpy',
                  comparative: 'lumpier',
                  superlative: 'lumpiest'
              },
              'lustrous': {
                  positive: 'lustrous',
                  comparative: 'more lustrous',
                  superlative: 'most lustrous'
              },
              'luxurious': {
                  positive: 'luxurious',
                  comparative: 'more luxurious',
                  superlative: 'most luxurious'
              },
              'mad': {
                  positive: 'mad',
                  comparative: 'madder',
                  superlative: 'maddest'
              },
              'made-up': {
                  positive: 'made-up',
                  comparative: 'more made-up',
                  superlative: 'most made-up'
              },
              'magnificent': {
                  positive: 'magnificent',
                  comparative: 'more magnificent',
                  superlative: 'most magnificent'
              },
              'majestic': {
                  positive: 'majestic',
                  comparative: 'more majestic',
                  superlative: 'most majestic'
              },
              'major': {
                  positive: 'major',
                  comparative: 'more major',
                  superlative: 'most major'
              },
              'male': {
                  positive: 'male',
                  comparative: 'male',
                  superlative: 'male'
              },
              'mammoth': {
                  positive: 'mammoth',
                  comparative: 'more mammoth',
                  superlative: 'most mammoth'
              },
              'many': {
                  positive: 'many',
                  comparative: 'more',
                  superlative: 'most'
              },
              'married': {
                  positive: 'married',
                  comparative: 'married',
                  superlative: 'married'
              },
              'marvelous': {
                  positive: 'marvelous',
                  comparative: 'more marvelous',
                  superlative: 'most marvelous'
              },
              'masculine': {
                  positive: 'masculine',
                  comparative: 'more masculine',
                  superlative: 'most masculine'
              },
              'massive': {
                  positive: 'massive',
                  comparative: 'more massive',
                  superlative: 'most massive'
              },
              'mature': {
                  positive: 'mature',
                  comparative: 'maturer',
                  superlative: 'maturest'
              },
              'meager': {
                  positive: 'meager',
                  comparative: 'meagerer',
                  superlative: 'meagerest'
              },
              'mealy': {
                  positive: 'mealy',
                  comparative: 'mealier',
                  superlative: 'mealiest'
              },
              'mean': {
                  positive: 'mean',
                  comparative: 'meaner',
                  superlative: 'meanest'
              },
              'measly': {
                  positive: 'measly',
                  comparative: 'measlier',
                  superlative: 'measliest'
              },
              'meaty': {
                  positive: 'meaty',
                  comparative: 'meatier',
                  superlative: 'meatiest'
              },
              'medical': {
                  positive: 'medical',
                  comparative: 'more medical',
                  superlative: 'most medical'
              },
              'mediocre': {
                  positive: 'mediocre',
                  comparative: 'more mediocre',
                  superlative: 'most mediocre'
              },
              'medium': {
                  positive: 'medium',
                  comparative: 'medium',
                  superlative: 'medium'
              },
              'meek': {
                  positive: 'meek',
                  comparative: 'meeker ',
                  superlative: 'meekest'
              },
              'mellow': {
                  positive: 'mellow',
                  comparative: 'mellower',
                  superlative: 'mellowest'
              },
              'melodic': {
                  positive: 'melodic',
                  comparative: 'more melodic',
                  superlative: 'most melodic'
              },
              'memorable': {
                  positive: 'memorable',
                  comparative: 'more memorable',
                  superlative: 'most memorable'
              },
              'menacing': {
                  positive: 'menacing',
                  comparative: 'more menacing',
                  superlative: 'most menacing'
              },
              'merry': {
                  positive: 'merry',
                  comparative: 'merrier',
                  superlative: 'merriest'
              },
              'messy': {
                  positive: 'messy',
                  comparative: 'messier',
                  superlative: 'messiest'
              },
              'metallic': {
                  positive: 'metallic',
                  comparative: 'more metallic',
                  superlative: 'most metallic'
              },
              'mild': {
                  positive: 'mild',
                  comparative: 'milder',
                  superlative: 'mildest'
              },
              'milky': {
                  positive: 'milky',
                  comparative: 'milkier',
                  superlative: 'milkiest'
              },
              'mindless': {
                  positive: 'mindless',
                  comparative: 'more mindless',
                  superlative: 'most mindless'
              },
              'miniature': {
                  positive: 'miniature',
                  comparative: 'more miniature',
                  superlative: 'most miniature'
              },
              'minor': {
                  positive: 'minor',
                  comparative: 'more minor',
                  superlative: 'most minor'
              },
              'minty': {
                  positive: 'minty',
                  comparative: 'mintier',
                  superlative: 'mintiest'
              },
              'miserable': {
                  positive: 'miserable',
                  comparative: 'miserabler',
                  superlative: 'miserablest'
              },
              'miserly': {
                  positive: 'miserly',
                  comparative: 'more miserly',
                  superlative: 'most miserly'
              },
              'misguided': {
                  positive: 'misguided',
                  comparative: 'more misguided',
                  superlative: 'most misguided'
              },
              'misty': {
                  positive: 'misty',
                  comparative: 'mistier',
                  superlative: 'mistiest'
              },
              'mixed': {
                  positive: 'mixed',
                  comparative: 'more mixed',
                  superlative: 'most mixed'
              },
              'modern': {
                  positive: 'modern',
                  comparative: 'more modern',
                  superlative: 'most modern'
              },
              'modest': {
                  positive: 'modest',
                  comparative: 'more modest',
                  superlative: 'most modest'
              },
              'moist': {
                  positive: 'moist',
                  comparative: 'moister',
                  superlative: 'moistest'
              },
              'monstrous': {
                  positive: 'monstrous',
                  comparative: 'more monstrous',
                  superlative: 'most monstrous'
              },
              'monthly': {
                  positive: 'monthly',
                  comparative: 'more monthly',
                  superlative: 'most monthly'
              },
              'monumental': {
                  positive: 'monumental',
                  comparative: 'more monumental',
                  superlative: 'most monumental'
              },
              'moral': {
                  positive: 'moral',
                  comparative: 'more moral',
                  superlative: 'most moral'
              },
              'mortified': {
                  positive: 'mortified',
                  comparative: 'more mortified',
                  superlative: 'most mortified'
              },
              'motherly': {
                  positive: 'motherly',
                  comparative: 'more motherly',
                  superlative: 'most motherly'
              },
              'motionless': {
                  positive: 'motionless',
                  comparative: 'motionless',
                  superlative: 'motionless'
              },
              'mountainous': {
                  positive: 'mountainous',
                  comparative: 'more mountainous',
                  superlative: 'most mountainous'
              },
              'muddy': {
                  positive: 'muddy',
                  comparative: 'muddier',
                  superlative: 'muddiest'
              },
              'muffled': {
                  positive: 'muffled',
                  comparative: 'more muffled',
                  superlative: 'most muffled'
              },
              'multicolored': {
                  positive: 'multicolored',
                  comparative: 'more multicolored',
                  superlative: 'most multicolored'
              },
              'mundane': {
                  positive: 'mundane',
                  comparative: 'mundaner',
                  superlative: 'mundanest'
              },
              'murky': {
                  positive: 'murky',
                  comparative: 'murkier',
                  superlative: 'murkiest'
              },
              'mushy': {
                  positive: 'mushy',
                  comparative: 'mushier',
                  superlative: 'mushiest'
              },
              'musty': {
                  positive: 'musty',
                  comparative: 'mustier',
                  superlative: 'mustiest'
              },
              'mysterious': {
                  positive: 'mysterious',
                  comparative: 'more mysterious',
                  superlative: 'most mysterious'
              },
              'naive': {
                  positive: 'naive',
                  comparative: 'more naive',
                  superlative: 'most naive'
              },
              'narrow': {
                  positive: 'narrow',
                  comparative: 'narrower',
                  superlative: 'narrowest'
              },
              'nasty': {
                  positive: 'nasty',
                  comparative: 'nastier',
                  superlative: 'nastiest'
              },
              'natural': {
                  positive: 'natural',
                  comparative: 'more natural',
                  superlative: 'most natural'
              },
              'naughty': {
                  positive: 'naughty',
                  comparative: 'naughtier',
                  superlative: 'naughtiest'
              },
              'nautical': {
                  positive: 'nautical',
                  comparative: 'more nautical',
                  superlative: 'most nautical'
              },
              'near': {
                  positive: 'near',
                  comparative: 'nearer',
                  superlative: 'nearest'
              },
              'neat': {
                  positive: 'neat',
                  comparative: 'neater',
                  superlative: 'neatest'
              },
              'necessary': {
                  positive: 'necessary',
                  comparative: 'more necessary',
                  superlative: 'most necessary'
              },
              'needy': {
                  positive: 'needy',
                  comparative: 'needier',
                  superlative: 'neediest'
              },
              'negative': {
                  positive: 'negative',
                  comparative: 'more negative',
                  superlative: 'most negative'
              },
              'neglected': {
                  positive: 'neglected',
                  comparative: 'more neglected',
                  superlative: 'most neglected'
              },
              'negligible': {
                  positive: 'negligible',
                  comparative: 'more negligible',
                  superlative: 'most negligible'
              },
              'neighboring': {
                  positive: 'neighboring',
                  comparative: 'neighboring',
                  superlative: 'neighboring'
              },
              'nervous': {
                  positive: 'nervous',
                  comparative: 'more nervous',
                  superlative: 'most nervous'
              },
              'new': {
                  positive: 'new',
                  comparative: 'newest',
                  superlative: 'newest'
              },
              'next': {
                  positive: 'next',
                  comparative: 'next',
                  superlative: 'next'
              },
              'nice': {
                  positive: 'nice',
                  comparative: 'nicer',
                  superlative: 'nicest'
              },
              'nifty': {
                  positive: 'nifty',
                  comparative: 'niftier',
                  superlative: 'niftiest'
              },
              'nigh': {
                  positive: 'nigh',
                  comparative: 'nigher',
                  superlative: 'nighest'
              },
              'nimble': {
                  positive: 'nimble',
                  comparative: 'nimbler',
                  superlative: 'nimblest'
              },
              'nippy': {
                  positive: 'nippy',
                  comparative: 'nippier',
                  superlative: 'nippiest'
              },
              'nocturnal': {
                  positive: 'nocturnal',
                  comparative: 'more nocturnal',
                  superlative: 'most nocturnal'
              },
              'noisy': {
                  positive: 'noisy',
                  comparative: 'noisier',
                  superlative: 'noisiest'
              },
              'nonstop': {
                  positive: 'nonstop',
                  comparative: 'nonstop',
                  superlative: 'nonstop'
              },
              'normal': {
                  positive: 'normal',
                  comparative: 'more normal',
                  superlative: 'most normal'
              },
              'notable': {
                  positive: 'notable',
                  comparative: 'more notable',
                  superlative: 'most notable'
              },
              'noted': {
                  positive: 'noted',
                  comparative: 'more noted',
                  superlative: 'most noted'
              },
              'noteworthy': {
                  positive: 'noteworthy',
                  comparative: 'noteworthier',
                  superlative: 'notewortiest'
              },
              'novel': {
                  positive: 'novel',
                  comparative: 'more novel',
                  superlative: 'most novel'
              },
              'noxious': {
                  positive: 'noxious',
                  comparative: 'more noxious',
                  superlative: 'most noxious'
              },
              'numb': {
                  positive: 'numb',
                  comparative: 'number',
                  superlative: 'numbest'
              },
              'nutritious': {
                  positive: 'nutritious',
                  comparative: 'more nutritious',
                  superlative: 'most nutritious'
              },
              'nutty': {
                  positive: 'nutty',
                  comparative: 'nuttier',
                  superlative: 'nuttiest'
              },
              'obedient': {
                  positive: 'obedient',
                  comparative: 'more obedient',
                  superlative: 'most obedient'
              },
              'obese': {
                  positive: 'obese',
                  comparative: 'more obese',
                  superlative: 'most obese'
              },
              'oblong': {
                  positive: 'oblong',
                  comparative: 'more oblong',
                  superlative: 'most oblong'
              },
              'obvious': {
                  positive: 'obvious',
                  comparative: 'more obvious',
                  superlative: 'most obvious'
              },
              'occasional': {
                  positive: 'occasional',
                  comparative: 'occasional',
                  superlative: 'occasional'
              },
              'odd': {
                  positive: 'odd',
                  comparative: 'odder',
                  superlative: 'oddest'
              },
              'oddball': {
                  positive: 'oddball',
                  comparative: 'oddball',
                  superlative: 'oddball'
              },
              'offbeat': {
                  positive: 'offbeat',
                  comparative: 'more offbeat',
                  superlative: 'most offbeat'
              },
              'offensive': {
                  positive: 'offensive',
                  comparative: 'more offensive',
                  superlative: 'most offensive'
              },
              'official': {
                  positive: 'official',
                  comparative: 'more official',
                  superlative: 'most official'
              },
              'oily': {
                  positive: 'oily',
                  comparative: 'oilier',
                  superlative: 'oiliest'
              },
              'old': {
                  positive: 'old',
                  comparative: 'older (people or things) OR elder (people)',
                  superlative: 'oldest (people or things) OR eldest (people)'
              },
              'old-fashioned': {
                  positive: 'old-fashioned',
                  comparative: 'more old-fashioned',
                  superlative: 'most old-fashioned'
              },
              'only': {
                  positive: 'only',
                  comparative: 'only',
                  superlative: 'only'
              },
              'open': {
                  positive: 'open',
                  comparative: 'more open',
                  superlative: 'most open'
              },
              'optimal': {
                  positive: 'optimal',
                  comparative: 'more optimal',
                  superlative: 'most optimal'
              },
              'optimistic': {
                  positive: 'optimistic',
                  comparative: 'more optimistic',
                  superlative: 'most optimistic'
              },
              'opulent': {
                  positive: 'opulent',
                  comparative: 'more opulent',
                  superlative: 'most opulent'
              },
              'orange': {
                  positive: 'orange',
                  comparative: 'oranger',
                  superlative: 'orangest'
              },
              'orderly': {
                  positive: 'orderly',
                  comparative: 'more orderly',
                  superlative: 'most orderly'
              },
              'ordinary': {
                  positive: 'ordinary',
                  comparative: 'more ordinary',
                  superlative: 'most ordinary'
              },
              'organic': {
                  positive: 'organic',
                  comparative: 'more organic',
                  superlative: 'most organic'
              },
              'original': {
                  positive: 'original',
                  comparative: 'more original',
                  superlative: 'most original'
              },
              'ornate': {
                  positive: 'ornate',
                  comparative: 'more ornate',
                  superlative: 'most ornate'
              },
              'ornery': {
                  positive: 'ornery',
                  comparative: 'ornerier',
                  superlative: 'orneriest'
              },
              'other': {
                  positive: 'other',
                  comparative: 'more other',
                  superlative: 'most other'
              },
              'out': {
                  positive: 'out',
                  comparative: 'outer',
                  superlative: 'outermost'
              },
              'outgoing': {
                  positive: 'outgoing',
                  comparative: 'more outgoing',
                  superlative: 'most outgoing'
              },
              'outlandish': {
                  positive: 'outlandish',
                  comparative: 'more outlandish',
                  superlative: 'most outlandish'
              },
              'outlying': {
                  positive: 'outlying',
                  comparative: 'more outlying',
                  superlative: 'most outlying'
              },
              'outrageous': {
                  positive: 'outrageous',
                  comparative: 'more outrageous',
                  superlative: 'most outrageous'
              },
              'outstanding': {
                  positive: 'outstanding',
                  comparative: 'more outstanding',
                  superlative: 'most outstanding'
              },
              'oval': {
                  positive: 'oval',
                  comparative: 'more oval',
                  superlative: 'most oval'
              },
              'overcooked': {
                  positive: 'overcooked',
                  comparative: 'more overcooked',
                  superlative: 'most overcooked'
              },
              'overdue': {
                  positive: 'overdue',
                  comparative: 'more overdue',
                  superlative: 'most overdue'
              },
              'overjoyed': {
                  positive: 'overjoyed',
                  comparative: 'more overjoyed',
                  superlative: 'most overjoyed'
              },
              'overlooked': {
                  positive: 'overlooked',
                  comparative: 'more overlooked',
                  superlative: 'most overlooked'
              },
              'palatable': {
                  positive: 'palatable',
                  comparative: 'more palatable',
                  superlative: 'most palatable'
              },
              'pale': {
                  positive: 'pale',
                  comparative: 'paler',
                  superlative: 'paleest'
              },
              'paltry': {
                  positive: 'paltry',
                  comparative: 'paltrier',
                  superlative: 'platriest'
              },
              'parallel': {
                  positive: 'parallel',
                  comparative: 'parallel',
                  superlative: 'parallel'
              },
              'parched': {
                  positive: 'parched',
                  comparative: 'more parched',
                  superlative: 'most parched'
              },
              'partial': {
                  positive: 'partial',
                  comparative: 'more partial',
                  superlative: 'most partial'
              },
              'passionate': {
                  positive: 'passionate',
                  comparative: 'more passionate',
                  superlative: 'most passionate'
              },
              'past': {
                  positive: 'past',
                  comparative: 'more past',
                  superlative: 'most past'
              },
              'peaceful': {
                  positive: 'peaceful',
                  comparative: 'peacefuller',
                  superlative: 'peacefullest'
              },
              'peppery': {
                  positive: 'peppery',
                  comparative: 'pepperier',
                  superlative: 'pepperiest'
              },
              'perfect': {
                  positive: 'perfect',
                  comparative: 'more perfect',
                  superlative: 'most perfect'
              },
              'perfumed': {
                  positive: 'perfumed',
                  comparative: 'more perfumed',
                  superlative: 'most perfumed'
              },
              'periodic': {
                  positive: 'periodic',
                  comparative: 'periodic',
                  superlative: 'periodic'
              },
              'perky': {
                  positive: 'perky',
                  comparative: 'perkier',
                  superlative: 'perkiest'
              },
              'personal': {
                  positive: 'personal',
                  comparative: 'more personal',
                  superlative: 'most personal'
              },
              'pertinent': {
                  positive: 'pertinent',
                  comparative: 'more pertinent',
                  superlative: 'most pertinent'
              },
              'pesky': {
                  positive: 'pesky',
                  comparative: 'peskier',
                  superlative: 'peskiest'
              },
              'pessimistic': {
                  positive: 'pessimistic',
                  comparative: 'more pessimistic',
                  superlative: 'most pessimistic'
              },
              'petty': {
                  positive: 'petty',
                  comparative: 'pettier',
                  superlative: 'pettiest'
              },
              'phony': {
                  positive: 'phony',
                  comparative: 'phonier',
                  superlative: 'phoniest'
              },
              'physical': {
                  positive: 'physical',
                  comparative: 'more physical',
                  superlative: 'most physical'
              },
              'piercing': {
                  positive: 'piercing',
                  comparative: 'more piercing',
                  superlative: 'most piercing'
              },
              'pink': {
                  positive: 'pink',
                  comparative: 'pinkier',
                  superlative: 'pinkiest'
              },
              'pitiful': {
                  positive: 'pitiful',
                  comparative: 'pitifuller',
                  superlative: 'pitifullest'
              },
              'plain': {
                  positive: 'plain',
                  comparative: 'plainer',
                  superlative: 'plainest'
              },
              'plaintive': {
                  positive: 'plaintive',
                  comparative: 'more plaintive',
                  superlative: 'most plaintive'
              },
              'plastic': {
                  positive: 'plastic',
                  comparative: 'more plastic',
                  superlative: 'most plastic'
              },
              'playful': {
                  positive: 'playful',
                  comparative: 'more playful',
                  superlative: 'most playful'
              },
              'pleasant': {
                  positive: 'pleasant',
                  comparative: 'more pleasant',
                  superlative: 'most pleasant'
              },
              'pleased': {
                  positive: 'pleased',
                  comparative: 'more pleased',
                  superlative: 'most pleased'
              },
              'pleasing': {
                  positive: 'pleasing',
                  comparative: 'more pleasing',
                  superlative: 'most pleasing'
              },
              'plump': {
                  positive: 'plump',
                  comparative: 'more plump',
                  superlative: 'most plump'
              },
              'plush': {
                  positive: 'plush',
                  comparative: 'plusher',
                  superlative: 'plushest'
              },
              'pointed': {
                  positive: 'pointed',
                  comparative: 'more pointed',
                  superlative: 'most pointed'
              },
              'pointless': {
                  positive: 'pointless',
                  comparative: 'more pointless',
                  superlative: 'most pointless'
              },
              'poised': {
                  positive: 'poised',
                  comparative: 'more poised',
                  superlative: 'most poised'
              },
              'polished': {
                  positive: 'polished',
                  comparative: 'more polished',
                  superlative: 'most polished'
              },
              'polite': {
                  positive: 'polite',
                  comparative: 'politer',
                  superlative: 'politest'
              },
              'political': {
                  positive: 'political',
                  comparative: 'more political',
                  superlative: 'most political'
              },
              'poor': {
                  positive: 'poor',
                  comparative: 'poorer',
                  superlative: 'poorest'
              },
              'popular': {
                  positive: 'popular',
                  comparative: 'more popular',
                  superlative: 'most popular'
              },
              'portly': {
                  positive: 'portly',
                  comparative: 'portlier',
                  superlative: 'portliest'
              },
              'posh': {
                  positive: 'posh',
                  comparative: 'posher',
                  superlative: 'poshest'
              },
              'positive': {
                  positive: 'positive',
                  comparative: 'more positive',
                  superlative: 'most positive'
              },
              'possible': {
                  positive: 'possible',
                  comparative: 'more possible',
                  superlative: 'most possible'
              },
              'potable': {
                  positive: 'potable',
                  comparative: 'more potable',
                  superlative: 'most potable'
              },
              'powerful': {
                  positive: 'powerful',
                  comparative: 'more powerful',
                  superlative: 'most powerful'
              },
              'powerless': {
                  positive: 'powerless',
                  comparative: 'more powerless',
                  superlative: 'most powerless'
              },
              'practical': {
                  positive: 'practical',
                  comparative: 'more practical',
                  superlative: 'most practical'
              },
              'precious': {
                  positive: 'precious',
                  comparative: 'more precious',
                  superlative: 'most precious'
              },
              'present': {
                  positive: 'present',
                  comparative: 'more present',
                  superlative: 'most present'
              },
              'prestigious': {
                  positive: 'prestigious',
                  comparative: 'more prestigious',
                  superlative: 'most prestigious'
              },
              'pretty': {
                  positive: 'pretty',
                  comparative: 'prettier',
                  superlative: 'prettiest'
              },
              'previous': {
                  positive: 'previous',
                  comparative: 'previous',
                  superlative: 'previous'
              },
              'pricey': {
                  positive: 'pricey',
                  comparative: 'pricier',
                  superlative: 'priciest'
              },
              'prickly': {
                  positive: 'prickly',
                  comparative: 'pricklier',
                  superlative: 'prickliest'
              },
              'primary': {
                  positive: 'primary',
                  comparative: 'more primary',
                  superlative: 'most primary'
              },
              'prime': {
                  positive: 'prime',
                  comparative: 'prime',
                  superlative: 'prime'
              },
              'pristine': {
                  positive: 'pristine',
                  comparative: 'more pristine',
                  superlative: 'most pristine'
              },
              'private': {
                  positive: 'private',
                  comparative: 'more private',
                  superlative: 'most private'
              },
              'prize': {
                  positive: 'prize',
                  comparative: 'prize',
                  superlative: 'prize'
              },
              'probable': {
                  positive: 'probable',
                  comparative: 'more probable',
                  superlative: 'most probable'
              },
              'productive': {
                  positive: 'productive',
                  comparative: 'more productive',
                  superlative: 'most productive'
              },
              'profitable': {
                  positive: 'profitable',
                  comparative: 'more profitable',
                  superlative: 'most profitable'
              },
              'profuse': {
                  positive: 'profuse',
                  comparative: 'more profuse',
                  superlative: 'most profuse'
              },
              'proper': {
                  positive: 'proper',
                  comparative: 'more proper',
                  superlative: 'most proper'
              },
              'prosperous': {
                  positive: 'prosperous',
                  comparative: 'more prosperous',
                  superlative: 'most prosperous'
              },
              'proud': {
                  positive: 'proud',
                  comparative: 'prouder',
                  superlative: 'proudest'
              },
              'prudent': {
                  positive: 'prudent',
                  comparative: 'more prudent',
                  superlative: 'most prudent'
              },
              'punctual': {
                  positive: 'punctual',
                  comparative: 'more punctual',
                  superlative: 'most punctual'
              },
              'pungent': {
                  positive: 'pungent',
                  comparative: 'more pungent',
                  superlative: 'most pungent'
              },
              'puny': {
                  positive: 'puny',
                  comparative: 'punier',
                  superlative: 'puniest'
              },
              'pure': {
                  positive: 'pure',
                  comparative: 'purer',
                  superlative: 'purest'
              },
              'purple': {
                  positive: 'purple',
                  comparative: 'purpler',
                  superlative: 'purplest'
              },
              'pushy': {
                  positive: 'pushy',
                  comparative: 'pushier',
                  superlative: 'pushiest'
              },
              'putrid': {
                  positive: 'putrid',
                  comparative: 'more putrid',
                  superlative: 'most putrid'
              },
              'puzzled': {
                  positive: 'puzzled',
                  comparative: 'more puzzled',
                  superlative: 'most puzzled'
              },
              'puzzling': {
                  positive: 'puzzling',
                  comparative: 'more puzzling',
                  superlative: 'most puzzling'
              },
              'quaint': {
                  positive: 'quaint',
                  comparative: 'quantier',
                  superlative: 'quantiest'
              },
              'qualified': {
                  positive: 'qualified',
                  comparative: 'more qualified',
                  superlative: 'most qualified'
              },
              'quarrelsome': {
                  positive: 'quarrelsome',
                  comparative: 'more quarrelsome',
                  superlative: 'most quarrelsome'
              },
              'quarterly': {
                  positive: 'quarterly',
                  comparative: 'quarterly',
                  superlative: 'quarterly'
              },
              'queasy': {
                  positive: 'queasy',
                  comparative: 'queasier',
                  superlative: 'queasiest'
              },
              'querulous': {
                  positive: 'querulous',
                  comparative: 'more querulous',
                  superlative: 'most querulous'
              },
              'questionable': {
                  positive: 'questionable',
                  comparative: 'more questionable',
                  superlative: 'most questionable'
              },
              'quick': {
                  positive: 'quick',
                  comparative: 'quicker',
                  superlative: 'quickest'
              },
              'quick-witted': {
                  positive: 'quick-witted',
                  comparative: 'more quick-witted',
                  superlative: 'most quick-witted'
              },
              'quiet': {
                  positive: 'quiet',
                  comparative: 'quieter',
                  superlative: 'quietest'
              },
              'quintessential': {
                  positive: 'quintessential',
                  comparative: 'more quintessential',
                  superlative: 'most quintessential'
              },
              'quirky': {
                  positive: 'quirky',
                  comparative: 'quirkier',
                  superlative: 'quirkiest'
              },
              'quixotic': {
                  positive: 'quixotic',
                  comparative: 'more quixotic',
                  superlative: 'most quixotic'
              },
              'quizzical': {
                  positive: 'quizzical',
                  comparative: 'more quizzical',
                  superlative: 'most quizzical'
              },
              'radiant': {
                  positive: 'radiant',
                  comparative: 'more radiant',
                  superlative: 'most radiant'
              },
              'ragged': {
                  positive: 'ragged',
                  comparative: 'more ragged',
                  superlative: 'most ragged'
              },
              'rapid': {
                  positive: 'rapid',
                  comparative: 'more rapid',
                  superlative: 'most rapid'
              },
              'rare': {
                  positive: 'rare',
                  comparative: 'rarer',
                  superlative: 'rarest'
              },
              'rash': {
                  positive: 'rash',
                  comparative: 'rasher',
                  superlative: 'rashest'
              },
              'raw': {
                  positive: 'raw',
                  comparative: 'rawer',
                  superlative: 'rawest'
              },
              'ready': {
                  positive: 'ready',
                  comparative: 'readier',
                  superlative: 'readiest'
              },
              'real': {
                  positive: 'real',
                  comparative: 'more real',
                  superlative: 'most real'
              },
              'realistic': {
                  positive: 'realistic',
                  comparative: 'more realistic',
                  superlative: 'most realistic'
              },
              'reasonable': {
                  positive: 'reasonable',
                  comparative: 'more reasonable',
                  superlative: 'most reasonable'
              },
              'recent': {
                  positive: 'recent',
                  comparative: 'more recent',
                  superlative: 'most recent'
              },
              'reckless': {
                  positive: 'reckless',
                  comparative: 'more reckless',
                  superlative: 'most reckless'
              },
              'rectangular': {
                  positive: 'rectangular',
                  comparative: 'rectangular',
                  superlative: 'rectangular'
              },
              'red': {
                  positive: 'red',
                  comparative: 'redder',
                  superlative: 'reddest'
              },
              'reflecting': {
                  positive: 'reflecting',
                  comparative: 'more reflecting',
                  superlative: 'most reflecting'
              },
              'regal': {
                  positive: 'regal',
                  comparative: 'more regal',
                  superlative: 'most regal'
              },
              'regular': {
                  positive: 'regular',
                  comparative: 'more regular',
                  superlative: 'most regular'
              },
              'reliable': {
                  positive: 'reliable',
                  comparative: 'more reliable',
                  superlative: 'most reliable'
              },
              'relieved': {
                  positive: 'relieved',
                  comparative: 'more relieved',
                  superlative: 'most relieved'
              },
              'remarkable': {
                  positive: 'remarkable',
                  comparative: 'more remarkable',
                  superlative: 'most remarkable'
              },
              'remorseful': {
                  positive: 'remorseful',
                  comparative: 'more remorseful',
                  superlative: 'most remorseful'
              },
              'remote': {
                  positive: 'remote',
                  comparative: 'more remote',
                  superlative: 'most remote'
              },
              'repentant': {
                  positive: 'repentant',
                  comparative: 'more repentant',
                  superlative: 'most repentant'
              },
              'repulsive': {
                  positive: 'repulsive',
                  comparative: 'more repulsive',
                  superlative: 'most repulsive'
              },
              'required': {
                  positive: 'required',
                  comparative: 'more required',
                  superlative: 'most required'
              },
              'respectful': {
                  positive: 'respectful',
                  comparative: 'more respectful',
                  superlative: 'most respectful'
              },
              'responsible': {
                  positive: 'responsible',
                  comparative: 'more responsible',
                  superlative: 'most responsible'
              },
              'rewarding': {
                  positive: 'rewarding',
                  comparative: 'more rewarding',
                  superlative: 'most rewarding'
              },
              'revolving': {
                  positive: 'revolving',
                  comparative: 'more revolving',
                  superlative: 'most revolving'
              },
              'rich ': {
                  positive: 'rich ',
                  comparative: 'richer',
                  superlative: 'richest'
              },
              'right': {
                  positive: 'right',
                  comparative: 'more right right',
                  superlative: 'rightmost right'
              },
              'rigid': {
                  positive: 'rigid',
                  comparative: 'more rigid',
                  superlative: 'most rigid'
              },
              'ringed': {
                  positive: 'ringed',
                  comparative: 'ringed',
                  superlative: 'ringed'
              },
              'ripe': {
                  positive: 'ripe',
                  comparative: 'riper',
                  superlative: 'ripest'
              },
              'risky': {
                  positive: 'risky',
                  comparative: 'riskier',
                  superlative: 'riskiest'
              },
              'roasted': {
                  positive: 'roasted',
                  comparative: 'more roasted',
                  superlative: 'most roasted'
              },
              'robust': {
                  positive: 'robust',
                  comparative: 'robuster',
                  superlative: 'robustest'
              },
              'roomy': {
                  positive: 'roomy',
                  comparative: 'roomier',
                  superlative: 'roomiest'
              },
              'rosy': {
                  positive: 'rosy',
                  comparative: 'rosier',
                  superlative: 'rosiest'
              },
              'rotating': {
                  positive: 'rotating',
                  comparative: 'rotating',
                  superlative: 'rotating'
              },
              'rotten': {
                  positive: 'rotten',
                  comparative: 'rottener',
                  superlative: 'rottenest'
              },
              'rough': {
                  positive: 'rough',
                  comparative: 'rougher',
                  superlative: 'roughest'
              },
              'round': {
                  positive: 'round',
                  comparative: 'rounder',
                  superlative: 'roundest'
              },
              'rowdy': {
                  positive: 'rowdy',
                  comparative: 'rowdier',
                  superlative: 'rowdiest'
              },
              'royal': {
                  positive: 'royal',
                  comparative: 'more royal',
                  superlative: 'most royal'
              },
              'rubbery': {
                  positive: 'rubbery',
                  comparative: 'rubberier',
                  superlative: 'rubberiest'
              },
              'ruddy': {
                  positive: 'ruddy',
                  comparative: 'ruddier',
                  superlative: 'rudderiest'
              },
              'rude': {
                  positive: 'rude',
                  comparative: 'ruder',
                  superlative: 'rudest'
              },
              'rundown': {
                  positive: 'rundown',
                  comparative: 'rundown',
                  superlative: 'rundown'
              },
              'runny': {
                  positive: 'runny',
                  comparative: 'runnier',
                  superlative: 'runniest'
              },
              'rural': {
                  positive: 'rural',
                  comparative: 'more rural',
                  superlative: 'most rural'
              },
              'rusty': {
                  positive: 'rusty',
                  comparative: 'rustier',
                  superlative: 'rustiest'
              },
              'sad': {
                  positive: 'sad',
                  comparative: 'sadder',
                  superlative: 'saddest'
              },
              'safe': {
                  positive: 'safe',
                  comparative: 'safer',
                  superlative: 'safeest'
              },
              'salty': {
                  positive: 'salty',
                  comparative: 'saltier',
                  superlative: 'saltiest'
              },
              'same': {
                  positive: 'same',
                  comparative: 'same',
                  superlative: 'same'
              },
              'sandy': {
                  positive: 'sandy',
                  comparative: 'sandier',
                  superlative: 'sandiest'
              },
              'sane': {
                  positive: 'sane',
                  comparative: 'saner',
                  superlative: 'sanest'
              },
              'sarcastic': {
                  positive: 'sarcastic',
                  comparative: 'more sarcastic',
                  superlative: 'most sarcastic'
              },
              'sardonic': {
                  positive: 'sardonic',
                  comparative: 'more sardonic',
                  superlative: 'most sardonic'
              },
              'satisfied': {
                  positive: 'satisfied',
                  comparative: 'more satisfied',
                  superlative: 'most satisfied'
              },
              'scaly': {
                  positive: 'scaly',
                  comparative: 'scalier',
                  superlative: 'scaliest'
              },
              'scarce': {
                  positive: 'scarce',
                  comparative: 'scarcer',
                  superlative: 'scarcest'
              },
              'scared': {
                  positive: 'scared',
                  comparative: 'more scared',
                  superlative: 'most scared'
              },
              'scary': {
                  positive: 'scary',
                  comparative: 'scarier',
                  superlative: 'scariest'
              },
              'scented': {
                  positive: 'scented',
                  comparative: 'more scented',
                  superlative: 'most scented'
              },
              'scholarly': {
                  positive: 'scholarly',
                  comparative: 'more scholarly',
                  superlative: 'most scholarly'
              },
              'scientific': {
                  positive: 'scientific',
                  comparative: 'more scientific',
                  superlative: 'most scientific'
              },
              'scornful': {
                  positive: 'scornful',
                  comparative: 'more scornful',
                  superlative: 'most scornful'
              },
              'scratchy': {
                  positive: 'scratchy',
                  comparative: 'scratchier',
                  superlative: 'scratchiest'
              },
              'scrawny': {
                  positive: 'scrawny',
                  comparative: 'scrawnier',
                  superlative: 'scrawniest'
              },
              'second': {
                  positive: 'second',
                  comparative: 'second',
                  superlative: 'second'
              },
              'secondary': {
                  positive: 'secondary',
                  comparative: 'more secondary',
                  superlative: 'most secondary'
              },
              'second-hand': {
                  positive: 'second-hand',
                  comparative: 'second-hand',
                  superlative: 'second-hand'
              },
              'secret': {
                  positive: 'secret',
                  comparative: 'more secret',
                  superlative: 'most secret'
              },
              'self-assured': {
                  positive: 'self-assured',
                  comparative: 'more self-assured',
                  superlative: 'most self-assured'
              },
              'selfish': {
                  positive: 'selfish',
                  comparative: 'more selfish',
                  superlative: 'most selfish'
              },
              'self-reliant': {
                  positive: 'self-reliant',
                  comparative: 'more self-reliant',
                  superlative: 'most self-reliant'
              },
              'sensible': {
                  positive: 'sensible',
                  comparative: 'more sensible',
                  superlative: 'most sensible'
              },
              'sentimental': {
                  positive: 'sentimental',
                  comparative: 'more sentimental',
                  superlative: 'most sentimental'
              },
              'separate': {
                  positive: 'separate',
                  comparative: 'separate',
                  superlative: 'separate'
              },
              'serene': {
                  positive: 'serene',
                  comparative: 'more serene',
                  superlative: 'most serene'
              },
              'serious': {
                  positive: 'serious',
                  comparative: 'more serious',
                  superlative: 'most serious'
              },
              'serpentine': {
                  positive: 'serpentine',
                  comparative: 'more serpentine',
                  superlative: 'most serpentine'
              },
              'severe': {
                  positive: 'severe',
                  comparative: 'more severe',
                  superlative: 'most severe'
              },
              'shabby': {
                  positive: 'shabby',
                  comparative: 'shabbier',
                  superlative: 'shabbiest'
              },
              'shadowy': {
                  positive: 'shadowy',
                  comparative: 'shadowier',
                  superlative: 'shadowiest'
              },
              'shady': {
                  positive: 'shady',
                  comparative: 'shadier',
                  superlative: 'shadiest'
              },
              'shallow': {
                  positive: 'shallow',
                  comparative: 'shallower',
                  superlative: 'shallowest'
              },
              'shameful': {
                  positive: 'shameful',
                  comparative: 'more shameful',
                  superlative: 'most shameful'
              },
              'shameless': {
                  positive: 'shameless',
                  comparative: 'more shameless',
                  superlative: 'most shameless'
              },
              'sharp': {
                  positive: 'sharp',
                  comparative: 'sharper',
                  superlative: 'sharpest'
              },
              'shiny': {
                  positive: 'shiny',
                  comparative: 'shinier',
                  superlative: 'shiniest'
              },
              'shocked': {
                  positive: 'shocked',
                  comparative: 'more shocked',
                  superlative: 'most shocked'
              },
              'shocking': {
                  positive: 'shocking',
                  comparative: 'more shocking',
                  superlative: 'most shocking'
              },
              'shoddy': {
                  positive: 'shoddy',
                  comparative: 'shoddier',
                  superlative: 'shoddiest'
              },
              'short': {
                  positive: 'short',
                  comparative: 'shorter',
                  superlative: 'shortest'
              },
              'short-term': {
                  positive: 'short-term',
                  comparative: 'shorter-term',
                  superlative: 'shortest-term'
              },
              'showy': {
                  positive: 'showy',
                  comparative: 'showier',
                  superlative: 'showiest'
              },
              'shrill': {
                  positive: 'shrill',
                  comparative: 'shriller',
                  superlative: 'shrillest'
              },
              'shy': {
                  positive: 'shy',
                  comparative: 'shyer',
                  superlative: 'shyest'
              },
              'sick': {
                  positive: 'sick',
                  comparative: 'sicker',
                  superlative: 'sickest'
              },
              'silent': {
                  positive: 'silent',
                  comparative: 'more silent',
                  superlative: 'most silent'
              },
              'silky': {
                  positive: 'silky',
                  comparative: 'silkier',
                  superlative: 'silkiest'
              },
              'silly': {
                  positive: 'silly',
                  comparative: 'sillier',
                  superlative: 'silliest'
              },
              'silver': {
                  positive: 'silver',
                  comparative: 'more silver',
                  superlative: 'most silver'
              },
              'similar': {
                  positive: 'similar',
                  comparative: 'more similar',
                  superlative: 'most similar'
              },
              'simple': {
                  positive: 'simple',
                  comparative: 'simpler',
                  superlative: 'simplest'
              },
              'simplistic': {
                  positive: 'simplistic',
                  comparative: 'more simplistic',
                  superlative: 'most simplistic'
              },
              'sincere': {
                  positive: 'sincere',
                  comparative: 'sincerer',
                  superlative: 'sincerest'
              },
              'sinful': {
                  positive: 'sinful',
                  comparative: 'more sinful',
                  superlative: 'most sinful'
              },
              'single': {
                  positive: 'single',
                  comparative: 'single',
                  superlative: 'single'
              },
              'sizzling': {
                  positive: 'sizzling',
                  comparative: 'more sizzling',
                  superlative: 'most sizzling'
              },
              'skeletal': {
                  positive: 'skeletal',
                  comparative: 'more skeletal',
                  superlative: 'most skeletal'
              },
              'skinny': {
                  positive: 'skinny',
                  comparative: 'skinnier',
                  superlative: 'skinniest'
              },
              'sleepy': {
                  positive: 'sleepy',
                  comparative: 'sleepier',
                  superlative: 'sleepiest'
              },
              'slight': {
                  positive: 'slight',
                  comparative: 'slighter',
                  superlative: 'slightest'
              },
              'slim': {
                  positive: 'slim',
                  comparative: 'slimmer',
                  superlative: 'slimmest'
              },
              'slimy': {
                  positive: 'slimy',
                  comparative: 'slimier',
                  superlative: 'slimiest'
              },
              'slippery': {
                  positive: 'slippery',
                  comparative: 'slipperier',
                  superlative: 'slipperiest'
              },
              'slow': {
                  positive: 'slow',
                  comparative: 'slower',
                  superlative: 'slowest'
              },
              'slushy': {
                  positive: 'slushy',
                  comparative: 'slushier',
                  superlative: 'slushiest'
              },
              'small': {
                  positive: 'small',
                  comparative: 'smaller',
                  superlative: 'smallest'
              },
              'smart': {
                  positive: 'smart',
                  comparative: 'smarter',
                  superlative: 'smartest'
              },
              'smelly': {
                  positive: 'smelly',
                  comparative: 'smellier',
                  superlative: 'smelliest'
              },
              'smoggy': {
                  positive: 'smoggy',
                  comparative: 'smoggier',
                  superlative: 'smoggiest'
              },
              'smoky': {
                  positive: 'smoky',
                  comparative: 'smokier',
                  superlative: 'smokiest'
              },
              'smooth': {
                  positive: 'smooth',
                  comparative: 'smoother',
                  superlative: 'smoothest'
              },
              'smug': {
                  positive: 'smug',
                  comparative: 'smugger',
                  superlative: 'smuggest'
              },
              'snappy': {
                  positive: 'snappy',
                  comparative: 'snappier',
                  superlative: 'snappiest'
              },
              'snarling': {
                  positive: 'snarling',
                  comparative: 'more snarling',
                  superlative: 'most snarling'
              },
              'sneaky': {
                  positive: 'sneaky',
                  comparative: 'sneakier',
                  superlative: 'sneakiest'
              },
              'snoopy': {
                  positive: 'snoopy',
                  comparative: 'snoopier',
                  superlative: 'snoopiest'
              },
              'sociable': {
                  positive: 'sociable',
                  comparative: 'more sociable',
                  superlative: 'most sociable'
              },
              'soft': {
                  positive: 'soft',
                  comparative: 'softer',
                  superlative: 'softest'
              },
              'soggy': {
                  positive: 'soggy',
                  comparative: 'soggier',
                  superlative: 'soggiest'
              },
              'solid': {
                  positive: 'solid',
                  comparative: 'more solid',
                  superlative: 'most solid'
              },
              'somber': {
                  positive: 'somber',
                  comparative: 'somberer',
                  superlative: 'somberest'
              },
              'soon': {
                  positive: 'soon',
                  comparative: 'sooner',
                  superlative: 'soonest'
              },
              'sophisticated': {
                  positive: 'sophisticated',
                  comparative: 'more sophisticated',
                  superlative: 'most sophisticated'
              },
              'sore': {
                  positive: 'sore',
                  comparative: 'sorer',
                  superlative: 'sorest'
              },
              'sorrowful': {
                  positive: 'sorrowful',
                  comparative: 'more sorrowful',
                  superlative: 'most sorrowful'
              },
              'sorry': {
                  positive: 'sorry',
                  comparative: 'sorrier',
                  superlative: 'sorriest'
              },
              'soulful': {
                  positive: 'soulful',
                  comparative: 'more soulful',
                  superlative: 'most soulful'
              },
              'soupy': {
                  positive: 'soupy',
                  comparative: 'soupier',
                  superlative: 'soupiest'
              },
              'sour': {
                  positive: 'sour',
                  comparative: 'sourer',
                  superlative: 'sourest'
              },
              'Spanish': {
                  positive: 'Spanish',
                  comparative: 'Spanish',
                  superlative: 'Spanish'
              },
              'sparkling': {
                  positive: 'sparkling',
                  comparative: 'sparkling',
                  superlative: 'sparkling'
              },
              'sparse': {
                  positive: 'sparse',
                  comparative: 'sparser',
                  superlative: 'sparsest'
              },
              'specific': {
                  positive: 'specific',
                  comparative: 'more specific',
                  superlative: 'most specific'
              },
              'spectacular': {
                  positive: 'spectacular',
                  comparative: 'more spectacular',
                  superlative: 'most spectacular'
              },
              'speedy': {
                  positive: 'speedy',
                  comparative: 'speedier',
                  superlative: 'speediest'
              },
              'spherical': {
                  positive: 'spherical',
                  comparative: 'more spherical',
                  superlative: 'most spherical'
              },
              'spicy': {
                  positive: 'spicy',
                  comparative: 'spicier',
                  superlative: 'spiciest'
              },
              'spiffy': {
                  positive: 'spiffy',
                  comparative: 'spiffier',
                  superlative: 'spiffiest'
              },
              'spirited': {
                  positive: 'spirited',
                  comparative: 'more spirited',
                  superlative: 'most spirited'
              },
              'spiteful': {
                  positive: 'spiteful',
                  comparative: 'spitefuller',
                  superlative: 'spitefullest'
              },
              'splendid': {
                  positive: 'splendid',
                  comparative: 'more splendid',
                  superlative: 'most splendid'
              },
              'spotless': {
                  positive: 'spotless',
                  comparative: 'more spotless',
                  superlative: 'most spotless'
              },
              'spotted': {
                  positive: 'spotted',
                  comparative: 'more spotted',
                  superlative: 'most spotted'
              },
              'spry': {
                  positive: 'spry',
                  comparative: 'sprier/spryer',
                  superlative: 'spriest/spryest'
              },
              'square': {
                  positive: 'square',
                  comparative: 'squarer',
                  superlative: 'squarest'
              },
              'squeaky': {
                  positive: 'squeaky',
                  comparative: 'squeakier',
                  superlative: 'squeakiest'
              },
              'squiggly': {
                  positive: 'squiggly',
                  comparative: 'squigglier',
                  superlative: 'squiggliest'
              },
              'stable': {
                  positive: 'stable',
                  comparative: 'more stable',
                  superlative: 'most stable'
              },
              'staid': {
                  positive: 'staid',
                  comparative: 'staider',
                  superlative: 'staidest'
              },
              'stained': {
                  positive: 'stained',
                  comparative: 'more stained',
                  superlative: 'most stained'
              },
              'stale': {
                  positive: 'stale',
                  comparative: 'staler',
                  superlative: 'stalest'
              },
              'standard': {
                  positive: 'standard',
                  comparative: 'more standard',
                  superlative: 'most standard'
              },
              'starchy': {
                  positive: 'starchy',
                  comparative: 'starchier',
                  superlative: 'starchiest'
              },
              'stark': {
                  positive: 'stark',
                  comparative: 'starker',
                  superlative: 'starkest'
              },
              'starry': {
                  positive: 'starry',
                  comparative: 'starrier',
                  superlative: 'starriest'
              },
              'steel': {
                  positive: 'steel',
                  comparative: 'steel',
                  superlative: 'steel'
              },
              'steep': {
                  positive: 'steep',
                  comparative: 'steeper',
                  superlative: 'steepest'
              },
              'sticky': {
                  positive: 'sticky',
                  comparative: 'stickier',
                  superlative: 'stickiest'
              },
              'stiff': {
                  positive: 'stiff',
                  comparative: 'stiffer',
                  superlative: 'stiffest'
              },
              'stimulating': {
                  positive: 'stimulating',
                  comparative: 'more stimulating',
                  superlative: 'most stimulating'
              },
              'stingy': {
                  positive: 'stingy',
                  comparative: 'stingier',
                  superlative: 'stingiest'
              },
              'stormy': {
                  positive: 'stormy',
                  comparative: 'stormier',
                  superlative: 'stormiest'
              },
              'straight': {
                  positive: 'straight',
                  comparative: 'straighter',
                  superlative: 'straightest'
              },
              'strange': {
                  positive: 'strange',
                  comparative: 'stranger',
                  superlative: 'strangest'
              },
              'strict': {
                  positive: 'strict',
                  comparative: 'stricter',
                  superlative: 'strictest'
              },
              'strident': {
                  positive: 'strident',
                  comparative: 'more strident',
                  superlative: 'most strident'
              },
              'striking': {
                  positive: 'striking',
                  comparative: 'more striking',
                  superlative: 'most striking'
              },
              'striped': {
                  positive: 'striped',
                  comparative: 'striped',
                  superlative: 'striped'
              },
              'strong': {
                  positive: 'strong',
                  comparative: 'stronger',
                  superlative: 'strongest'
              },
              'studious': {
                  positive: 'studious',
                  comparative: 'more studious',
                  superlative: 'most studious'
              },
              'stunning': {
                  positive: 'stunning',
                  comparative: 'more stunning',
                  superlative: 'most stunning'
              },
              'stupendous': {
                  positive: 'stupendous',
                  comparative: 'more stupendous',
                  superlative: 'most stupendous'
              },
              'stupid': {
                  positive: 'stupid',
                  comparative: 'more stupid',
                  superlative: 'most stupid'
              },
              'sturdy': {
                  positive: 'sturdy',
                  comparative: 'sturdier',
                  superlative: 'sturdiest'
              },
              'stylish': {
                  positive: 'stylish',
                  comparative: 'more stylish',
                  superlative: 'most stylish'
              },
              'subdued': {
                  positive: 'subdued',
                  comparative: 'more subdued',
                  superlative: 'most subdued'
              },
              'submissive': {
                  positive: 'submissive',
                  comparative: 'more submissive',
                  superlative: 'most submissive'
              },
              'substantial': {
                  positive: 'substantial',
                  comparative: 'more substantial',
                  superlative: 'most substantial'
              },
              'subtle': {
                  positive: 'subtle',
                  comparative: 'more subtle',
                  superlative: 'most subtle'
              },
              'suburban': {
                  positive: 'suburban',
                  comparative: 'more suburban',
                  superlative: 'most suburban'
              },
              'sudden': {
                  positive: 'sudden',
                  comparative: 'more sudden',
                  superlative: 'most sudden'
              },
              'sugary': {
                  positive: 'sugary',
                  comparative: 'sugarier',
                  superlative: 'sugariest'
              },
              'sunny': {
                  positive: 'sunny',
                  comparative: 'sunnier',
                  superlative: 'sunniest'
              },
              'super': {
                  positive: 'super',
                  comparative: 'super',
                  superlative: 'super'
              },
              'superb': {
                  positive: 'superb',
                  comparative: 'superber',
                  superlative: 'superest'
              },
              'superficial': {
                  positive: 'superficial',
                  comparative: 'more superficial',
                  superlative: 'most superficial'
              },
              'superior': {
                  positive: 'superior',
                  comparative: 'superior',
                  superlative: 'superior'
              },
              'supportive': {
                  positive: 'supportive',
                  comparative: 'more supportive',
                  superlative: 'most supportive'
              },
              'sure-footed': {
                  positive: 'sure-footed',
                  comparative: 'more sure-footed',
                  superlative: 'most sure-footed'
              },
              'surprised': {
                  positive: 'surprised',
                  comparative: 'more surprised',
                  superlative: 'most surprised'
              },
              'suspicious': {
                  positive: 'suspicious',
                  comparative: 'more suspicious',
                  superlative: 'most suspicious'
              },
              'sweaty': {
                  positive: 'sweaty',
                  comparative: 'sweatier',
                  superlative: 'sweatiest'
              },
              'sweet': {
                  positive: 'sweet',
                  comparative: 'sweeter',
                  superlative: 'sweetest'
              },
              'svelte': {
                  positive: 'svelte',
                  comparative: 'svelter',
                  superlative: 'sveltest'
              },
              'sweltering': {
                  positive: 'sweltering',
                  comparative: 'more sweltering',
                  superlative: 'most sweltering'
              },
              'swift': {
                  positive: 'swift',
                  comparative: 'swifter',
                  superlative: 'swiftest'
              },
              'sympathetic': {
                  positive: 'sympathetic',
                  comparative: 'more sympathetic',
                  superlative: 'most sympathetic'
              },
              'talkative': {
                  positive: 'talkative',
                  comparative: 'more talkative',
                  superlative: 'most talkative'
              },
              'tall': {
                  positive: 'tall',
                  comparative: 'taller',
                  superlative: 'tallest'
              },
              'tame': {
                  positive: 'tame',
                  comparative: 'tamer',
                  superlative: 'tamest'
              },
              'tan': {
                  positive: 'tan',
                  comparative: 'tanner',
                  superlative: 'tannest'
              },
              'tangible': {
                  positive: 'tangible',
                  comparative: 'more tangible',
                  superlative: 'most tangible'
              },
              'tart': {
                  positive: 'tart',
                  comparative: 'tarter',
                  superlative: 'tartest'
              },
              'tasty': {
                  positive: 'tasty',
                  comparative: 'tastier',
                  superlative: 'tastiest'
              },
              'tattered': {
                  positive: 'tattered',
                  comparative: 'tattered',
                  superlative: 'tattered'
              },
              'taut': {
                  positive: 'taut',
                  comparative: 'tauter',
                  superlative: 'tautest'
              },
              'tedious': {
                  positive: 'tedious',
                  comparative: 'more tedious',
                  superlative: 'most tedious'
              },
              'teeming': {
                  positive: 'teeming',
                  comparative: 'more teeming',
                  superlative: 'most teeming'
              },
              'tempting': {
                  positive: 'tempting',
                  comparative: 'more tempting',
                  superlative: 'most tempting'
              },
              'tender': {
                  positive: 'tender',
                  comparative: 'tenderer',
                  superlative: 'tenderest'
              },
              'tense': {
                  positive: 'tense',
                  comparative: 'tenser',
                  superlative: 'tensest'
              },
              'tepid': {
                  positive: 'tepid',
                  comparative: 'tepid',
                  superlative: 'tepid'
              },
              'terrible': {
                  positive: 'terrible',
                  comparative: 'more terrible',
                  superlative: 'most terrible'
              },
              'terrific': {
                  positive: 'terrific',
                  comparative: 'more terrific',
                  superlative: 'most terrific'
              },
              'testy': {
                  positive: 'testy',
                  comparative: 'testier',
                  superlative: 'testiest'
              },
              'thankful': {
                  positive: 'thankful',
                  comparative: 'more thankful',
                  superlative: 'most thankful'
              },
              'thick': {
                  positive: 'thick',
                  comparative: 'thicker',
                  superlative: 'thickest'
              },
              'thin': {
                  positive: 'thin',
                  comparative: 'thinner',
                  superlative: 'thinnest'
              },
              'third': {
                  positive: 'third',
                  comparative: 'third',
                  superlative: 'third'
              },
              'thirsty': {
                  positive: 'thirsty',
                  comparative: 'thirstier',
                  superlative: 'thirstiest'
              },
              'thorny': {
                  positive: 'thorny',
                  comparative: 'thornier',
                  superlative: 'thorniest'
              },
              'thorough': {
                  positive: 'thorough',
                  comparative: 'more thorough',
                  superlative: 'most thorough'
              },
              'thoughtful': {
                  positive: 'thoughtful',
                  comparative: 'more thoughtful',
                  superlative: 'most thoughtful'
              },
              'threadbare': {
                  positive: 'threadbare',
                  comparative: 'more threadbare',
                  superlative: 'most threadbare'
              },
              'thrifty': {
                  positive: 'thrifty',
                  comparative: 'thriftier',
                  superlative: 'thriftiest'
              },
              'thunderous': {
                  positive: 'thunderous',
                  comparative: 'more thunderous',
                  superlative: 'most thunderous'
              },
              'tidy': {
                  positive: 'tidy',
                  comparative: 'tidier',
                  superlative: 'tidiest'
              },
              'tight': {
                  positive: 'tight',
                  comparative: 'tighter',
                  superlative: 'tighest'
              },
              'timely': {
                  positive: 'timely',
                  comparative: 'timlier',
                  superlative: 'timliest'
              },
              'tinted': {
                  positive: 'tinted',
                  comparative: 'more tinted',
                  superlative: 'most tinted'
              },
              'tiny': {
                  positive: 'tiny',
                  comparative: 'tinier',
                  superlative: 'tiniest'
              },
              'tired': {
                  positive: 'tired',
                  comparative: 'more tired',
                  superlative: 'most tired'
              },
              'total': {
                  positive: 'total',
                  comparative: 'more total',
                  superlative: 'most total'
              },
              'tough': {
                  positive: 'tough',
                  comparative: 'tougher',
                  superlative: 'toughest'
              },
              'tragic': {
                  positive: 'tragic',
                  comparative: 'more tragic',
                  superlative: 'most tragic'
              },
              'trained': {
                  positive: 'trained',
                  comparative: 'more trained',
                  superlative: 'most trained'
              },
              'traumatic': {
                  positive: 'traumatic',
                  comparative: 'more traumatic',
                  superlative: 'most traumatic'
              },
              'treasured': {
                  positive: 'treasured',
                  comparative: 'more treasured',
                  superlative: 'most treasured'
              },
              'tremendous': {
                  positive: 'tremendous',
                  comparative: 'more tremendous',
                  superlative: 'most tremendous'
              },
              'triangular': {
                  positive: 'triangular',
                  comparative: 'more triangular',
                  superlative: 'most triangular'
              },
              'tricky': {
                  positive: 'tricky',
                  comparative: 'trickier',
                  superlative: 'trickiest'
              },
              'trifling': {
                  positive: 'trifling',
                  comparative: 'more trifling',
                  superlative: 'most trifling'
              },
              'trim': {
                  positive: 'trim',
                  comparative: 'trimmer',
                  superlative: 'trimmest'
              },
              'trivial': {
                  positive: 'trivial',
                  comparative: 'more trivial',
                  superlative: 'most trivial'
              },
              'troubled': {
                  positive: 'troubled',
                  comparative: 'more troubled',
                  superlative: 'most troubled'
              },
              'true': {
                  positive: 'true',
                  comparative: 'truer',
                  superlative: 'truest'
              },
              'trustworthy': {
                  positive: 'trustworthy',
                  comparative: 'trustworthier',
                  superlative: 'trustworthiest'
              },
              'trusty': {
                  positive: 'trusty',
                  comparative: 'trustier',
                  superlative: 'trustiest'
              },
              'truthful': {
                  positive: 'truthful',
                  comparative: 'more truthful',
                  superlative: 'most truthful'
              },
              'tubby': {
                  positive: 'tubby',
                  comparative: 'tubbier',
                  superlative: 'tubbiest'
              },
              'turbulent': {
                  positive: 'turbulent',
                  comparative: 'more turbulent',
                  superlative: 'most turbulent'
              },
              'twin': {
                  positive: 'twin',
                  comparative: 'twin',
                  superlative: 'twin'
              },
              'ugly': {
                  positive: 'ugly',
                  comparative: 'uglier',
                  superlative: 'ugliest'
              },
              'ultimate': {
                  positive: 'ultimate',
                  comparative: 'ultimate',
                  superlative: 'ultimate'
              },
              'unacceptable': {
                  positive: 'unacceptable',
                  comparative: 'more unacceptable',
                  superlative: 'most unacceptable'
              },
              'unaware': {
                  positive: 'unaware',
                  comparative: 'more unaware',
                  superlative: 'most unaware'
              },
              'uncomfortable': {
                  positive: 'uncomfortable',
                  comparative: 'more uncomfortable',
                  superlative: 'most uncomfortable'
              },
              'uncommon': {
                  positive: 'uncommon',
                  comparative: 'uncommoner',
                  superlative: 'uncommonest'
              },
              'unconscious': {
                  positive: 'unconscious',
                  comparative: 'more unconscious',
                  superlative: 'most unconscious'
              },
              'understated': {
                  positive: 'understated',
                  comparative: 'more understated',
                  superlative: 'most understated'
              },
              'unequaled': {
                  positive: 'unequaled',
                  comparative: 'unequaled',
                  superlative: 'unequaled'
              },
              'unequalled': {
                  positive: 'unequalled',
                  comparative: 'unequalled',
                  superlative: 'unequalled'
              },
              'uneven': {
                  positive: 'uneven',
                  comparative: 'more uneven',
                  superlative: 'most uneven'
              },
              'unfinished': {
                  positive: 'unfinished',
                  comparative: 'unfinished',
                  superlative: 'unfinished'
              },
              'unfit': {
                  positive: 'unfit',
                  comparative: 'unfitter',
                  superlative: 'unfittest'
              },
              'unfolded': {
                  positive: 'unfolded',
                  comparative: 'unfolded',
                  superlative: 'unfolded'
              },
              'unfortunate': {
                  positive: 'unfortunate',
                  comparative: 'more unfortunate',
                  superlative: 'most unfortunate'
              },
              'unhappy': {
                  positive: 'unhappy',
                  comparative: 'unhappier',
                  superlative: 'unhappiest'
              },
              'unhealthy': {
                  positive: 'unhealthy',
                  comparative: 'unhealthier',
                  superlative: 'unhealthiest'
              },
              'uniform': {
                  positive: 'uniform',
                  comparative: 'more uniform',
                  superlative: 'most uniform'
              },
              'unimportant': {
                  positive: 'unimportant',
                  comparative: 'more unimportant',
                  superlative: 'most unimportant'
              },
              'unique': {
                  positive: 'unique',
                  comparative: 'more unique',
                  superlative: 'most unique'
              },
              'united': {
                  positive: 'united',
                  comparative: 'united',
                  superlative: 'united'
              },
              'unkempt': {
                  positive: 'unkempt',
                  comparative: 'more unkempt',
                  superlative: 'most unkempt'
              },
              'unknown': {
                  positive: 'unknown',
                  comparative: 'more unknown',
                  superlative: 'most unknown'
              },
              'unlawful': {
                  positive: 'unlawful',
                  comparative: 'more unlawful',
                  superlative: 'most unlawful'
              },
              'unlined': {
                  positive: 'unlined',
                  comparative: 'unlined',
                  superlative: 'unlined'
              },
              'unlucky': {
                  positive: 'unlucky',
                  comparative: 'unluckier',
                  superlative: 'unluckiest'
              },
              'unnatural': {
                  positive: 'unnatural',
                  comparative: 'more unnatural',
                  superlative: 'most unnatural'
              },
              'unpleasant': {
                  positive: 'unpleasant',
                  comparative: 'more unpleasant',
                  superlative: 'most unpleasant'
              },
              'unrealistic': {
                  positive: 'unrealistic',
                  comparative: 'more unrealistic',
                  superlative: 'most unrealistic'
              },
              'unripe': {
                  positive: 'unripe',
                  comparative: 'unriper',
                  superlative: 'unripest'
              },
              'unruly': {
                  positive: 'unruly',
                  comparative: 'unrulier',
                  superlative: 'unruliest'
              },
              'unselfish': {
                  positive: 'unselfish',
                  comparative: 'more unselfish',
                  superlative: 'most unselfish'
              },
              'unsightly': {
                  positive: 'unsightly',
                  comparative: 'more unsightly',
                  superlative: 'most unsightly'
              },
              'unsteady': {
                  positive: 'unsteady',
                  comparative: 'unsteadier',
                  superlative: 'unsteadiest'
              },
              'unsung': {
                  positive: 'unsung',
                  comparative: 'more unsung',
                  superlative: 'most unsung'
              },
              'untidy': {
                  positive: 'untidy',
                  comparative: 'untidier',
                  superlative: 'untidiest'
              },
              'untimely': {
                  positive: 'untimely',
                  comparative: 'more untimely',
                  superlative: 'most untimely'
              },
              'untried': {
                  positive: 'untried',
                  comparative: 'untried',
                  superlative: 'untried'
              },
              'untrue': {
                  positive: 'untrue',
                  comparative: 'more untrue',
                  superlative: 'most untrue'
              },
              'unused': {
                  positive: 'unused',
                  comparative: 'more unused',
                  superlative: 'most unused'
              },
              'unusual': {
                  positive: 'unusual',
                  comparative: 'more unusual',
                  superlative: 'most unusual'
              },
              'unwelcome': {
                  positive: 'unwelcome',
                  comparative: 'more unwelcome',
                  superlative: 'most unwelcome'
              },
              'unwieldy': {
                  positive: 'unwieldy',
                  comparative: 'unwieldier',
                  superlative: 'unwieldiest'
              },
              'unwilling': {
                  positive: 'unwilling',
                  comparative: 'more unwilling',
                  superlative: 'most unwilling'
              },
              'unwitting': {
                  positive: 'unwitting',
                  comparative: 'more unwitting',
                  superlative: 'most unwitting'
              },
              'unwritten': {
                  positive: 'unwritten',
                  comparative: 'unwritten',
                  superlative: 'unwritten'
              },
              'up': {
                  positive: 'up',
                  comparative: 'upper',
                  superlative: 'uppermost'
              },
              'upbeat': {
                  positive: 'upbeat',
                  comparative: 'more upbeat',
                  superlative: 'most upbeat'
              },
              'upright': {
                  positive: 'upright',
                  comparative: 'more upright',
                  superlative: 'most upright'
              },
              'upset': {
                  positive: 'upset',
                  comparative: 'more upset',
                  superlative: 'most upset'
              },
              'urban': {
                  positive: 'urban',
                  comparative: 'more urban',
                  superlative: 'most urban'
              },
              'usable': {
                  positive: 'usable',
                  comparative: 'more usable',
                  superlative: 'most usable'
              },
              'used': {
                  positive: 'used',
                  comparative: 'more used',
                  superlative: 'most used'
              },
              'useful': {
                  positive: 'useful',
                  comparative: 'more useful',
                  superlative: 'most useful'
              },
              'useless': {
                  positive: 'useless',
                  comparative: 'more useless',
                  superlative: 'most useless'
              },
              'utilized': {
                  positive: 'utilized',
                  comparative: 'utilized',
                  superlative: 'utilized'
              },
              'utter': {
                  positive: 'utter',
                  comparative: 'utter',
                  superlative: 'utter'
              },
              'vacant': {
                  positive: 'vacant',
                  comparative: 'more vacant',
                  superlative: 'most vacant'
              },
              'vague': {
                  positive: 'vague',
                  comparative: 'vaguer',
                  superlative: 'vaguest'
              },
              'vain': {
                  positive: 'vain',
                  comparative: 'vainer',
                  superlative: 'vainest'
              },
              'valid': {
                  positive: 'valid',
                  comparative: 'more valid',
                  superlative: 'most valid'
              },
              'valuable': {
                  positive: 'valuable',
                  comparative: 'more valuable',
                  superlative: 'most valuable'
              },
              'wan': {
                  positive: 'wan',
                  comparative: 'wanner',
                  superlative: 'wannest'
              },
              'vapid': {
                  positive: 'vapid',
                  comparative: 'more vapid',
                  superlative: 'most vapid'
              },
              'variable': {
                  positive: 'variable',
                  comparative: 'more variable',
                  superlative: 'most variable'
              },
              'warlike': {
                  positive: 'warlike',
                  comparative: 'more warlike',
                  superlative: 'most warlike'
              },
              'warm': {
                  positive: 'warm',
                  comparative: 'warmer',
                  superlative: 'warmest'
              },
              'warmhearted': {
                  positive: 'warmhearted',
                  comparative: 'more warmhearted',
                  superlative: 'most warmhearted'
              },
              'warped': {
                  positive: 'warped',
                  comparative: 'more warped',
                  superlative: 'most warped'
              },
              'wary': {
                  positive: 'wary',
                  comparative: 'warier',
                  superlative: 'wariest'
              },
              'vast': {
                  positive: 'vast',
                  comparative: 'vaster',
                  superlative: 'vastest'
              },
              'wasteful': {
                  positive: 'wasteful',
                  comparative: 'more wasteful',
                  superlative: 'most wasteful'
              },
              'watchful': {
                  positive: 'watchful',
                  comparative: 'more watchful',
                  superlative: 'most watchful'
              },
              'waterlogged': {
                  positive: 'waterlogged',
                  comparative: 'more waterlogged',
                  superlative: 'most waterlogged'
              },
              'watery': {
                  positive: 'watery',
                  comparative: 'waterier',
                  superlative: 'wateriest'
              },
              'wavy': {
                  positive: 'wavy',
                  comparative: 'wavier',
                  superlative: 'waviest'
              },
              'weak': {
                  positive: 'weak',
                  comparative: 'weaker',
                  superlative: 'weakest'
              },
              'wealthy': {
                  positive: 'wealthy',
                  comparative: 'wealthy',
                  superlative: 'wealthy'
              },
              'weary': {
                  positive: 'weary',
                  comparative: 'wearier',
                  superlative: 'weariest'
              },
              'webbed': {
                  positive: 'webbed',
                  comparative: 'webbed',
                  superlative: 'webbed'
              },
              'wee': {
                  positive: 'wee',
                  comparative: 'weer',
                  superlative: 'weest'
              },
              'weekly': {
                  positive: 'weekly',
                  comparative: 'weekly',
                  superlative: 'weekly'
              },
              'weepy': {
                  positive: 'weepy',
                  comparative: 'weepier',
                  superlative: 'weepiest'
              },
              'weighty': {
                  positive: 'weighty',
                  comparative: 'weightier',
                  superlative: 'weightiest'
              },
              'weird': {
                  positive: 'weird',
                  comparative: 'weirder',
                  superlative: 'weirdest'
              },
              'welcome': {
                  positive: 'welcome',
                  comparative: 'more welcome',
                  superlative: 'most welcome'
              },
              'well': {
                  positive: 'well',
                  comparative: 'better',
                  superlative: 'best'
              },
              'well-documented': {
                  positive: 'well-documented',
                  comparative: 'more well-documented',
                  superlative: 'most well-documented'
              },
              'well-groomed': {
                  positive: 'well-groomed',
                  comparative: 'more well-groomed',
                  superlative: 'most well-groomed'
              },
              'well-informed': {
                  positive: 'well-informed',
                  comparative: 'more well-informed',
                  superlative: 'most well-informed'
              },
              'well-lit': {
                  positive: 'well-lit',
                  comparative: 'more well-lit',
                  superlative: 'most well-lit'
              },
              'well-made': {
                  positive: 'well-made',
                  comparative: 'more well-made',
                  superlative: 'most well-made'
              },
              'well-off': {
                  positive: 'well-off',
                  comparative: 'more well-off',
                  superlative: 'most well-off'
              },
              'well-to-do': {
                  positive: 'well-to-do',
                  comparative: 'more well-to-do',
                  superlative: 'most well-to-do'
              },
              'well-worn': {
                  positive: 'well-worn',
                  comparative: 'more well-worn',
                  superlative: 'most well-worn'
              },
              'velvety': {
                  positive: 'velvety',
                  comparative: 'more velvety',
                  superlative: 'most velvety'
              },
              'venerated': {
                  positive: 'venerated',
                  comparative: 'more venerated',
                  superlative: 'most venerated'
              },
              'vengeful': {
                  positive: 'vengeful',
                  comparative: 'more vengeful',
                  superlative: 'most vengeful'
              },
              'verifiable': {
                  positive: 'verifiable',
                  comparative: 'more verifiable',
                  superlative: 'most verifiable'
              },
              'wet': {
                  positive: 'wet',
                  comparative: 'wetter',
                  superlative: 'wettest'
              },
              'whimsical': {
                  positive: 'whimsical',
                  comparative: 'more whimsical',
                  superlative: 'most whimsical'
              },
              'whirlwind': {
                  positive: 'whirlwind',
                  comparative: 'whirlwind',
                  superlative: 'whirlwind'
              },
              'white': {
                  positive: 'white',
                  comparative: 'whiter',
                  superlative: 'whitest'
              },
              'whole': {
                  positive: 'whole',
                  comparative: 'more whole',
                  superlative: 'most whole'
              },
              'whopping': {
                  positive: 'whopping',
                  comparative: 'whopping',
                  superlative: 'whopping'
              },
              'vibrant': {
                  positive: 'vibrant',
                  comparative: 'more vibrant',
                  superlative: 'most vibrant'
              },
              'vicious': {
                  positive: 'vicious',
                  comparative: 'more vicious',
                  superlative: 'most vicious'
              },
              'wicked': {
                  positive: 'wicked',
                  comparative: 'more wicked',
                  superlative: 'most wicked'
              },
              'victorious': {
                  positive: 'victorious',
                  comparative: 'more victorious',
                  superlative: 'most victorious'
              },
              'wide': {
                  positive: 'wide',
                  comparative: 'wider',
                  superlative: 'widest'
              },
              'wide-eyed': {
                  positive: 'wide-eyed',
                  comparative: 'more wide-eyed',
                  superlative: 'most wide-eyed'
              },
              'wiggly': {
                  positive: 'wiggly',
                  comparative: 'wigglier',
                  superlative: 'wiggliest'
              },
              'vigilant': {
                  positive: 'vigilant',
                  comparative: 'more vigilant',
                  superlative: 'most vigilant'
              },
              'vigorous': {
                  positive: 'vigorous',
                  comparative: 'more vigorous',
                  superlative: 'most vigorous'
              },
              'wild': {
                  positive: 'wild',
                  comparative: 'wilder',
                  superlative: 'wildest'
              },
              'villainous': {
                  positive: 'villainous',
                  comparative: 'more villainous',
                  superlative: 'most villainous'
              },
              'willing': {
                  positive: 'willing',
                  comparative: 'more willing',
                  superlative: 'most willing'
              },
              'wilted': {
                  positive: 'wilted',
                  comparative: 'more wilted',
                  superlative: 'most wilted'
              },
              'winding': {
                  positive: 'winding',
                  comparative: 'more winding',
                  superlative: 'most winding'
              },
              'windy': {
                  positive: 'windy',
                  comparative: 'windier',
                  superlative: 'windiest'
              },
              'winged': {
                  positive: 'winged',
                  comparative: 'winged',
                  superlative: 'winged'
              },
              'violent': {
                  positive: 'violent',
                  comparative: 'more violent',
                  superlative: 'most violent'
              },
              'violet': {
                  positive: 'violet',
                  comparative: 'violeter',
                  superlative: 'violetest'
              },
              'virtual': {
                  positive: 'virtual',
                  comparative: 'virtual',
                  superlative: 'virtual'
              },
              'virtuous': {
                  positive: 'virtuous',
                  comparative: 'more virtuous',
                  superlative: 'most virtuous'
              },
              'wiry': {
                  positive: 'wiry',
                  comparative: 'wirier',
                  superlative: 'wiriest'
              },
              'wise�': {
                  positive: 'wise�',
                  comparative: 'wiser',
                  superlative: 'wisest'
              },
              'visible': {
                  positive: 'visible',
                  comparative: 'more visible',
                  superlative: 'most visible'
              },
              'vital': {
                  positive: 'vital',
                  comparative: 'more vital',
                  superlative: 'most vital'
              },
              'witty': {
                  positive: 'witty',
                  comparative: 'wittier',
                  superlative: 'wittiest'
              },
              'vivacious': {
                  positive: 'vivacious',
                  comparative: 'more vivacious',
                  superlative: 'most vivacious'
              },
              'vivid': {
                  positive: 'vivid',
                  comparative: 'vivider',
                  superlative: 'vividest'
              },
              'wobbly': {
                  positive: 'wobbly',
                  comparative: 'wobblier',
                  superlative: 'wobbliest'
              },
              'woeful': {
                  positive: 'woeful',
                  comparative: 'woefuller',
                  superlative: 'woefullest'
              },
              'voluminous': {
                  positive: 'voluminous',
                  comparative: 'more voluminous',
                  superlative: 'most voluminous'
              },
              'wonderful': {
                  positive: 'wonderful',
                  comparative: 'more wonderful',
                  superlative: 'most wonderful'
              },
              'wooden': {
                  positive: 'wooden',
                  comparative: 'more wooden',
                  superlative: 'most wooden'
              },
              'woozy': {
                  positive: 'woozy',
                  comparative: 'woozier',
                  superlative: 'wooziest'
              },
              'wordy': {
                  positive: 'wordy',
                  comparative: 'wordier',
                  superlative: 'wordiest'
              },
              'worldly': {
                  positive: 'worldly',
                  comparative: 'worldlier',
                  superlative: 'worldliest'
              },
              'worn': {
                  positive: 'worn',
                  comparative: 'more worn',
                  superlative: 'most worn'
              },
              'worried': {
                  positive: 'worried',
                  comparative: 'more worried',
                  superlative: 'most worried'
              },
              'worrisome': {
                  positive: 'worrisome',
                  comparative: 'more worrisome',
                  superlative: 'most worrisome'
              },
              'worthless': {
                  positive: 'worthless',
                  comparative: 'more worthless',
                  superlative: 'most worthless'
              },
              'worthwhile': {
                  positive: 'worthwhile',
                  comparative: 'more worthwhile',
                  superlative: 'most worthwhile'
              },
              'worthy': {
                  positive: 'worthy',
                  comparative: 'worthier',
                  superlative: 'worthiest'
              },
              'wrathful': {
                  positive: 'wrathful',
                  comparative: 'more wrathful',
                  superlative: 'most wrathful'
              },
              'wretched': {
                  positive: 'wretched',
                  comparative: 'more wretched',
                  superlative: 'most wretched'
              },
              'writhing': {
                  positive: 'writhing',
                  comparative: 'more writhing',
                  superlative: 'most writhing'
              },
              'wrong': {
                  positive: 'wrong',
                  comparative: 'more wrong',
                  superlative: 'most wrong'
              },
              'wry': {
                  positive: 'wry',
                  comparative: 'wrier/wryer',
                  superlative: 'wriest/wryest'
              },
              'yawning': {
                  positive: 'yawning',
                  comparative: 'more yawning',
                  superlative: 'most yawning'
              },
              'yearly': {
                  positive: 'yearly',
                  comparative: 'yearly',
                  superlative: 'yearly'
              },
              'yellow': {
                  positive: 'yellow',
                  comparative: 'yellower',
                  superlative: 'yellowest'
              },
              'yellowish': {
                  positive: 'yellowish',
                  comparative: 'yellowish',
                  superlative: 'yellowish'
              },
              'young': {
                  positive: 'young',
                  comparative: 'younger',
                  superlative: 'youngest'
              },
              'youthful': {
                  positive: 'youthful',
                  comparative: 'more youthful',
                  superlative: 'most youthful'
              },
              'yummy': {
                  positive: 'yummy',
                  comparative: 'yummier',
                  superlative: 'yummiest'
              },
              'zany': {
                  positive: 'zany',
                  comparative: 'zanier',
                  superlative: 'zaniest'
              },
              'zealous': {
                  positive: 'zealous',
                  comparative: 'more zealous',
                  superlative: 'most zealous'
              },
              'zesty': {
                  positive: 'zesty',
                  comparative: 'zestier',
                  superlative: 'zestiest'
              },
              'zigzag': {
                  positive: 'zigzag',
                  comparative: 'more zigzag',
                  superlative: 'most zigzag'
              }
          }
        }
      });

})();