import { Test, TestingModule } from '@nestjs/testing';
import { TweetSvcController } from './tweet-svc.controller';
import { TweetSvcService } from './tweet-svc.service';

describe('TweetSvcController', () => {
  let tweetSvcController: TweetSvcController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [TweetSvcController],
      providers: [TweetSvcService],
    }).compile();

    tweetSvcController = app.get<TweetSvcController>(TweetSvcController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(tweetSvcController.getHello()).toBe('Hello World!');
    });
  });
});
